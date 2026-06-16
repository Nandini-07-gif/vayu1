import jwt
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify
from backend.app.models import db, IndustryUser
from flask import current_app

auth_bp = Blueprint('auth', __name__)

def generate_session_token(user_id):
    """Generates an encrypted JWT access token valid for 24 hours"""
    try:
        payload = {
            'exp': datetime.utcnow() + timedelta(days=1),
            'iat': datetime.utcnow(),
            'sub': user_id
        }
        return jwt.encode(
            payload,
            current_app.config.get('SECRET_KEY'),
            algorithm='HS256'
        )
    except Exception as e:
        return str(e)


@auth_bp.route('/register', methods=['POST'])
def register_industry():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Missing registration data payload"}), 400

    # Extract onboarding fields exactly from your UI form mapping
    owner_name = data.get('owner_name')
    industry_name = data.get('industry_name')
    cpcb_no = data.get('cpcb_registration_no')
    industry_type = data.get('industry_type')
    location = data.get('location_district')
    phone = data.get('contact_phone')
    password = data.get('password')

    # Quick validation check for empty critical parameters
    if not all([owner_name, industry_name, cpcb_no, industry_type, location, phone, password]):
        return jsonify({"error": "All alignment form fields are mandatory"}), 400

    # Ensure duplicate CPCB Consent numbers can't register twice
    existing_user = IndustryUser.query.filter_by(cpcb_registration_no=cpcb_no).first()
    if existing_user:
        return jsonify({"error": "An enterprise with this CPCB Consent Number already exists"}), 409

    try:
        # Create user record instance and hash the password via model layer abstraction helpers
        new_industry = IndustryUser(
            owner_name=owner_name,
            industry_name=industry_name,
            cpcb_registration_no=cpcb_no,
            industry_type=industry_type,
            location_district=location,
            contact_phone=phone
        )
        new_industry.set_password(password)

        db.session.add(new_industry)
        db.session.commit()

        # Generate live session token right away so they log in instantly upon signing up
        token = generate_session_token(new_industry.id)

        return jsonify({
            "status": "Success",
            "message": "Enterprise registered under CPCB Compliance framework.",
            "auth_token": token,
            "industry": {
                "name": industry_name,
                "cpcb_no": cpcb_no
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Database provisioning error: {str(e)}"}), 500


@auth_bp.route('/login', methods=['POST'])
def login_industry():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Missing login payload credentials"}), 400

    cpcb_no = data.get('cpcb_registration_no')
    password = data.get('password')

    if not cpcb_no or not password:
        return jsonify({"error": "Consent Number and Password are required parameters"}), 400

    # Lookup user record inside the DB container
    industry = IndustryUser.query.filter_by(cpcb_registration_no=cpcb_no).first()

    # Check existence and decrypt hashed passwords safely
    if industry and industry.check_password(password):
        token = generate_session_token(industry.id)
        return jsonify({
            "status": "Success",
            "message": "Authentication token verified.",
            "auth_token": token,
            "industry": {
                "name": industry.industry_name,
                "cpcb_no": industry.cpcb_registration_no,
                "type": industry.industry_type
            }
        }), 200

    return jsonify({"error": "Invalid CPCB Consent credentials or password mismatch"}), 401