import os
import logging
import json
import google.generativeai as genai
from typing import List, Dict
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

async def chat(session_id: str, user_message: str, history: List[dict], persona: str, language: str) -> dict:
    """
    Handles conversational AI interaction with Gemini 1.5 Flash.
    """
    try:
        from services.persona_service import get_system_prompt
        
        system_prompt = get_system_prompt(persona)
        
        # Initialize model with grounding
        model = genai.GenerativeModel(
            model_name='gemini-1.5-flash',
            system_instruction=f"{system_prompt} IMPORTANT: You MUST respond in {language} language. Use the appropriate script (e.g. Devanagari for Hindi).",
            tools=[{"google_search_retrieval": {}}]
        )
        
        # Format history for Gemini
        chat_session = model.start_chat(history=history)
        
        # Append language instruction to user message to be doubly sure
        instruction = f"[Respond in {language}] "
        response = chat_session.send_message(instruction + user_message)
        
        # Request follow-up suggestions from a secondary, faster call to keep it clean
        suggestions = await get_suggestions(user_message, response.text)
        
        return {
            "reply": response.text,
            "suggestions": suggestions
        }
    except Exception as e:
        logger.error(f"Error in Gemini chat: {e}")
        return {
            "reply": "I'm sorry, I'm having a bit of trouble connecting to my knowledge base right now. Please try again in a moment.",
            "suggestions": ["How do I register to vote?", "What documents do I need?"]
        }

async def get_suggestions(user_msg: str, bot_reply: str) -> List[str]:
    """
    Generates 2-3 follow-up question suggestions.
    """
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        prompt = f"""Based on this user message: "{user_msg}" and my reply: "{bot_reply}", 
        generate 2-3 short, contextual follow-up question suggestions for the user. 
        Return ONLY a JSON array of strings."""
        
        response = model.generate_content(prompt)
        content = response.text.strip()
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        
        suggestions = json.loads(content)
        return suggestions[:3]
    except:
        return ["Tell me more", "What are the next steps?"]
