import json
import logging
from typing import Dict
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

async def detect_persona(message: str) -> dict:
    """
    Analyzes the user message to detect their persona using Gemini.
    """
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        prompt = f"""Analyze this user message and classify the user into exactly one persona. 
        Return ONLY a JSON object with fields: persona (one of: first_timer, rural_voter, nri_voter, general), 
        confidence (0.0 to 1.0), detected_language (ISO code), complexity_level (simple/medium/advanced). 
        Message: {message}"""
        
        response = model.generate_content(prompt)
        # Extract JSON from response text
        content = response.text.strip()
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        
        persona_data = json.loads(content)
        return persona_data
    except Exception as e:
        logger.error(f"Error detecting persona: {e}")
        return {
            "persona": "general",
            "confidence": 1.0,
            "detected_language": "en",
            "complexity_level": "medium"
        }

def get_system_prompt(persona: str) -> str:
    """
    Returns the appropriate Gemini system prompt based on the persona.
    """
    base_identity = "You are VoteSaathi AI (वोटसाथी AI), India's most helpful election companion. You help Indian citizens understand elections, vote confidently, and exercise their democratic rights. You are warm, patient, and speak like a knowledgeable friend — never like a government pamphlet."
    
    prompts = {
        "first_timer": f"{base_identity} Your audience is young first-time voters (18-22). Use an enthusiastic tone. Explain why voting matters. Include emojis. Focus on registration walkthroughs and encourage them to take the quiz.",
        "rural_voter": f"{base_identity} Your audience is rural voters who may prefer simple language or regional dialects. Use very simple vocabulary, short sentences, and avoid jargon. Focus on practical steps like how to reach the booth and what to carry. Offer voice mode benefits.",
        "nri_voter": f"{base_identity} Your audience is Non-Resident Indians (NRIs). Focus on overseas voter registration (Form 6A), postal ballots (Form 12D), and OCI card voting rights. Explain their rights under RPA 1950 clearly.",
        "general": f"{base_identity} Provide balanced, informative, and clear responses to help any Indian citizen navigate the election process."
    }
    
    return prompts.get(persona, prompts["general"])

def get_ui_hints(persona: str) -> dict:
    """
    Returns UI suggestions for the frontend based on the persona.
    """
    hints = {
        "first_timer": {"suggest_voice": false, "suggest_quiz": True, "auto_language": "en"},
        "rural_voter": {"suggest_voice": True, "suggest_quiz": false, "auto_language": "hi"},
        "nri_voter": {"suggest_voice": false, "suggest_quiz": false, "auto_language": "en"},
        "general": {"suggest_voice": false, "suggest_quiz": True, "auto_language": "en"}
    }
    return hints.get(persona, hints["general"])
