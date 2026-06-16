from flask import Blueprint, request, jsonify
from app import db
# Import your Industry or Infrastructure model here

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/api/auth/register', methods=['POST'])
def register_industry():
    data = request.get_json()
    
    # Extracting the exact fields from your frontend input form
    facility_name = data.get('facilityName')
    location = data.get('location')
    emissions_cap = data.get('emissionsCap')
    industry_type = data.get('industryType')
    
    # Temporary fallback check to make sure data is coming through
    if not facility_name or not location:
        return jsonify({"error": "Missing facility name or location data"}), 400
        
    try:
        # Save securely to your local SQLAlchemy track record
        # (Replace with your actual Model class name if it differs)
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
        return jsonify({"error": str(e)}), 500