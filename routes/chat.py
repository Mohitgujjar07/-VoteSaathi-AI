from fastapi import APIRouter, HTTPException, Depends
from models.schemas import ChatRequest, ChatResponse, PersonaDetectResponse
from services.gemini_service import chat
from services.persona_service import detect_persona, get_ui_hints
from services.firebase_service import save_session_persona
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Main chat endpoint. Handles persona detection on first message and generates Gemini response.
    """
    try:
        # If history is empty, it's the first message - detect persona
        persona = request.persona
        if not request.history:
            persona_data = await detect_persona(request.user_message)
            persona = persona_data["persona"]
            await save_session_persona(str(request.session_id), persona_data)
            logger.info(f"Detected persona: {persona} for session: {request.session_id}")

        response = await chat(
            str(request.session_id),
            request.user_message,
            request.history,
            persona,
            request.language
        )
        
        return response
    except Exception as e:
        logger.error(f"Chat endpoint error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.post("/detect-persona", response_model=PersonaDetectResponse)
async def detect_persona_endpoint(message: str):
    """
    Explicitly detect persona from a message.
    """
    data = await detect_persona(message)
    return data
