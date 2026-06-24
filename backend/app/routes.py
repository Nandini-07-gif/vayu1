from flask import Blueprint, request, jsonify
from app import db
from app.models import Infrastructure

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/')
def index():
    return "<h1>Welcome to the Vayu1 API</h1><p>The server is running successfully!</p>"

@auth_bp.route('/api/auth/register', methods=['POST'])
def register_industry():
    data = request.get_json()
    print("DEBUG RECEIVED DATA:", data)

    facility_name = data.get('facilityName')
    location = data.get('location')
    emissions_cap = data.get('emissionsCap')
    industry_type = data.get('industryType')

    if not facility_name or not location:
        return jsonify({"error": "Missing facility name or location data"}), 400

    try:
        new_industry = Infrastructure(
            facility_name=facility_name,
            location=location,
            emissions_cap=emissions_cap,
            industry_type=industry_type
        )
        db.session.add(new_industry)
        db.session.commit()

        print(f"Onboarding structural node: {facility_name} - {industry_type}")

        return jsonify({
            "message": "Onboarding Successful",
            "industry": {
                "name": facility_name,
                "type": industry_type,
                "cpcb_no": emissions_cap or "CPCB-TEMP-99"
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500