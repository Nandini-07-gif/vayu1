from datetime import datetime, timedelta, timezone
import jwt
from flask import Blueprint, current_app, request, jsonify
from app import db
from app.models import Infrastructure, IndustryUser, Reading
from app.sockets import socketio

auth_bp = Blueprint('auth', __name__)

NUMERIC_READING_FIELDS = ('pm25', 'pm10', 'so2', 'nox', 'co', 'voc')


def generate_session_token(user_id):
    now = datetime.now(timezone.utc)
    payload = {
        'exp': now + timedelta(days=1),
        'iat': now,
        'sub': str(user_id),
    }
    return jwt.encode(
        payload,
        current_app.config['SECRET_KEY'],
        algorithm='HS256',
    )


@auth_bp.route('/')
def index():
    return "<h1>Welcome to the Vayu1 API</h1><p>The server is running successfully!</p>"


@auth_bp.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok", "service": "vayu-backend"}), 200


@auth_bp.route('/api/auth/register', methods=['POST'])
def register_industry():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON"}), 400

    # Support both current UI form keys and legacy facilityName keys
    owner_name = data.get('owner_name') or data.get('facilityName')
    industry_name = data.get('industry_name') or data.get('facilityName')
    location = data.get('location_district') or data.get('location')
    cpcb_no = data.get('cpcb_registration_no') or data.get('emissionsCap')
    industry_type = data.get('industry_type') or data.get('industryType') or 'Industrial'
    contact_phone = data.get('contact_phone')
    password = data.get('password')

    if not industry_name or not location:
        return jsonify({"error": "Missing facility/industry name or location data"}), 400

    try:
        # Full user registration path when CPCB number and password are supplied
        if cpcb_no and password:
            existing_user = IndustryUser.query.filter_by(cpcb_registration_no=cpcb_no).first()
            if existing_user:
                return jsonify({
                    "error": "An enterprise with this CPCB Consent Number already exists"
                }), 409

            user = IndustryUser(
                owner_name=owner_name or industry_name,
                industry_name=industry_name,
                cpcb_registration_no=cpcb_no,
                industry_type=industry_type,
                location_district=location,
                contact_phone=contact_phone,
            )
            user.set_password(password)
            db.session.add(user)

            # Keep Infrastructure table in sync for compatibility
            new_industry = Infrastructure(
                facility_name=industry_name,
                location=location,
                emissions_cap=str(cpcb_no),
                industry_type=industry_type,
            )
            db.session.add(new_industry)
            db.session.commit()

            token = generate_session_token(user.id)
            return jsonify({
                "message": "Onboarding Successful",
                "auth_token": token,
                "industry": user.to_dict(),
            }), 201

        # Legacy onboarding path (without password)
        new_industry = Infrastructure(
            facility_name=industry_name,
            location=location,
            emissions_cap=str(cpcb_no or "CPCB-TEMP-99"),
            industry_type=industry_type,
        )
        db.session.add(new_industry)
        db.session.commit()

        return jsonify({
            "message": "Onboarding Successful",
            "industry": {
                "name": industry_name,
                "type": industry_type,
                "cpcb_no": cpcb_no or "CPCB-TEMP-99",
            },
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@auth_bp.route('/api/auth/login', methods=['POST'])
def login_industry():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON"}), 400

    cpcb_no = data.get('cpcb_registration_no')
    password = data.get('password')

    if not cpcb_no or not password:
        return jsonify({"error": "CPCB Registration Number and password are required"}), 400

    user = IndustryUser.query.filter_by(cpcb_registration_no=cpcb_no).first()
    if user and user.check_password(password):
        token = generate_session_token(user.id)
        return jsonify({
            "status": "Success",
            "message": "Authentication token verified.",
            "auth_token": token,
            "industry": user.to_dict(),
        }), 200

    return jsonify({"error": "Invalid CPCB Registration Number or password"}), 401


@auth_bp.route('/api/readings', methods=['POST'])
def create_reading():
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or not data:
        return jsonify({"error": "Request body must be a non-empty JSON object"}), 400

    parsed = {}
    has_metric = False
    for field in NUMERIC_READING_FIELDS:
        if field in data and data[field] is not None:
            try:
                parsed[field] = float(data[field])
                has_metric = True
            except (TypeError, ValueError):
                return jsonify({"error": f"Field '{field}' must be a valid number"}), 400

    if not has_metric:
        return jsonify({
            "error": "Provide at least one reading field: pm25, pm10, so2, nox, co, voc"
        }), 400

    try:
        reading = Reading(
            node_id=str(data.get('node_id') or 'esp32-node-1'),
            **parsed,
        )
        db.session.add(reading)
        db.session.commit()

        payload = reading.to_dict()
        socketio.emit('live_emission_update', payload)
        return jsonify(payload), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@auth_bp.route('/api/readings', methods=['GET'])
def get_readings():
    limit_param = request.args.get('limit', '100')
    try:
        limit = max(1, min(int(limit_param), 1000))
    except ValueError:
        return jsonify({"error": "Query parameter 'limit' must be an integer"}), 400

    readings = Reading.query.order_by(Reading.timestamp.desc(), Reading.id.desc()).limit(limit).all()
    return jsonify([r.to_dict() for r in readings]), 200


@auth_bp.route('/api/readings/latest', methods=['GET'])
def get_latest_reading():
    reading = Reading.query.order_by(Reading.timestamp.desc(), Reading.id.desc()).first()
    if not reading:
        return jsonify({"reading": None}), 200
    return jsonify(reading.to_dict()), 200
