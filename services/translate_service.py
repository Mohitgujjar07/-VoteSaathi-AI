import os
import logging
import httpx
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

API_KEY = os.getenv("GOOGLE_TRANSLATE_API_KEY")
BASE_URL = "https://translation.googleapis.com/language/translate/v2"

async def translate_text(text: str, target_language: str) -> str:
    """
    Translates text using Google Cloud Translate API v2.
    """
    if target_language == "en":
        return text
        
    try:
        async with httpx.AsyncClient() as client:
            params = {
                "q": text,
                "target": target_language,
                "key": API_KEY
            }
            response = await client.post(BASE_URL, params=params)
            response.raise_for_status()
            
            data = response.json()
            translated_text = data["data"]["translations"][0]["translatedText"]
            return translated_text
    except Exception as e:
        logger.error(f"Translation error: {e}")
        return text # Return original text on failure
