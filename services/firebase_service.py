import os
import logging
import firebase_admin
from firebase_admin import credentials, firestore, messaging
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# Global instances
db = None
fcm = None

def init_firebase():
    """
    Initializes Firebase Admin SDK.
    """
    global db, fcm
    try:
        cred_path = os.getenv("FIREBASE_CREDENTIALS_JSON")
        if cred_path and os.path.exists(cred_path):
            cred = credentials.Certificate(cred_path)
            firebase_admin.initialize_app(cred)
            db = firestore.client()
            logger.info("Firebase initialized successfully.")
        else:
            logger.warning("Firebase credentials not found. Running in mock mode.")
    except Exception as e:
        logger.error(f"Failed to initialize Firebase: {e}")

async def save_session_persona(session_id: str, persona_data: dict):
    """
    Saves detected persona to Firestore.
    """
    if db:
        try:
            db.collection("sessions").document(session_id).set({
                "persona": persona_data,
                "updated_at": firestore.SERVER_TIMESTAMP
            }, merge=True)
        except Exception as e:
            logger.error(f"Firestore error: {e}")

async def subscribe_to_alerts(token: str, state: str, session_id: str):
    """
    Saves FCM token and state preference to Firestore.
    """
    if db:
        try:
            db.collection("subscribers").document(token).set({
                "state": state,
                "session_id": session_id,
                "subscribed_at": firestore.SERVER_TIMESTAMP
            })
            return True
        except Exception as e:
            logger.error(f"FCM subscription error: {e}")
            return False
    return True # Mock success

init_firebase()
