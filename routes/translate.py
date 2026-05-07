from fastapi import APIRouter, HTTPException
from models.schemas import TranslateRequest, TranslateResponse
from services.translate_service import translate_text
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/", response_model=TranslateResponse)
async def translate_endpoint(request: TranslateRequest):
    """
    Utility endpoint for translating text.
    """
    try:
        translated = await translate_text(request.text, request.target_language)
        return TranslateResponse(translated_text=translated)
    except Exception as e:
        logger.error(f"Translation endpoint error: {e}")
        raise HTTPException(status_code=500, detail="Translation failed")
