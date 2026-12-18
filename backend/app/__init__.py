from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from app.config import Config
from app.sockets import socketio

db = SQLAlchemy()


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    cors_origins = app.config.get('CORS_ORIGINS', '*')
    origins = (
        [o.strip() for o in cors_origins.split(',') if o.strip()]
        if isinstance(cors_origins, str) and cors_origins != '*'
        else '*'
    )
    CORS(app, origins=origins)

    db.init_app(app)
    socketio.init_app(app, cors_allowed_origins=origins)

    from app.routes import auth_bp
    app.register_blueprint(auth_bp)

    @app.errorhandler(404)
    def not_found(_err):
        return jsonify({
            "error": "Not found",
            "path": request.path,
            "available_routes": [
                "GET /",
                "GET /api/health",
                "POST /api/auth/register",
                "POST /api/auth/login",
                "GET /api/readings",
                "POST /api/readings",
                "GET /api/readings/latest",
            ],
        }), 404

    with app.app_context():
        from app import models  # noqa: F401
        db.create_all()

    return app
