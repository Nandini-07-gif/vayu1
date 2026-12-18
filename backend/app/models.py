from datetime import datetime, timezone
from werkzeug.security import generate_password_hash, check_password_hash
from app import db


class Infrastructure(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    facility_name = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(100), nullable=False)
    emissions_cap = db.Column(db.String(50), nullable=False)
    industry_type = db.Column(db.String(100), nullable=False)


class IndustryUser(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    owner_name = db.Column(db.String(120), nullable=False)
    industry_name = db.Column(db.String(120), nullable=False)
    cpcb_registration_no = db.Column(db.String(80), unique=True, nullable=False)
    industry_type = db.Column(db.String(100), nullable=False)
    location_district = db.Column(db.String(120), nullable=False)
    contact_phone = db.Column(db.String(30), nullable=True)
    password_hash = db.Column(db.String(256), nullable=False)
    created_at = db.Column(
        db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False
    )

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.industry_name,
            "owner_name": self.owner_name,
            "cpcb_no": self.cpcb_registration_no,
            "type": self.industry_type,
            "location": self.location_district,
        }


class Reading(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    node_id = db.Column(db.String(80), nullable=True, default="esp32-node-1")
    pm25 = db.Column(db.Float, nullable=True)
    pm10 = db.Column(db.Float, nullable=True)
    so2 = db.Column(db.Float, nullable=True)
    nox = db.Column(db.Float, nullable=True)
    co = db.Column(db.Float, nullable=True)
    voc = db.Column(db.Float, nullable=True)
    timestamp = db.Column(
        db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False
    )

    def to_dict(self):
        ts = None
        if self.timestamp:
            ts = (
                self.timestamp.replace(tzinfo=timezone.utc).isoformat()
                if self.timestamp.tzinfo is None
                else self.timestamp.isoformat()
            )
        return {
            "id": self.id,
            "node_id": self.node_id,
            "pm25": self.pm25,
            "pm10": self.pm10,
            "so2": self.so2,
            "nox": self.nox,
            "co": self.co,
            "voc": self.voc,
            "timestamp": ts,
        }
