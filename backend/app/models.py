from app import db

class Infrastructure(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    facility_name = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(100), nullable=False)
    emissions_cap = db.Column(db.String(50), nullable=False)
    industry_type = db.Column(db.String(100), nullable=False)