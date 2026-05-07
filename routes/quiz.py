from fastapi import APIRouter, HTTPException
from models.schemas import QuizGenerateRequest, QuizQuestion, QuizSubmitRequest, QuizSubmitResponse
import google.generativeai as genai
import json
import logging
import os

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/generate", response_model=dict)
async def generate_quiz(request: QuizGenerateRequest):
    """
    Generates 5 dynamic quiz questions using Gemini.
    """
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        prompt = f"""Generate 5 multiple choice questions about Indian elections for a {request.difficulty} level user interested in {request.category}. 
        Return ONLY a JSON array where each item has: question (string), options (array of 4 strings), correct_index (0–3), explanation (string explaining why the answer is correct). 
        Make questions relevant to actual Indian election law, ECI rules, and real civic knowledge."""
        
        response = model.generate_content(prompt)
        content = response.text.strip()
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        
        questions = json.loads(content)
        return {"questions": questions}
    except Exception as e:
        logger.error(f"Quiz generation error: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate quiz")

@router.post("/submit", response_model=QuizSubmitResponse)
async def submit_quiz(request: QuizSubmitRequest):
    """
    Evaluates quiz submission and assigns a badge.
    """
    score = 0
    for i, answer in enumerate(request.answers):
        if i < len(request.questions) and answer == request.questions[i].correct_index:
            score += 1
            
    total = len(request.questions)
    percentage = (score / total) * 100 if total > 0 else 0
    
    if percentage >= 100:
        badge = "🏆 VoteSaathi Champion"
        feedback = "Outstanding! You are a master of Indian democracy."
    elif percentage >= 80:
        badge = "🥇 Election Expert"
        feedback = "Excellent knowledge! You're well-informed."
    elif percentage >= 60:
        badge = "🥈 Informed Voter"
        feedback = "Good job! You have a solid grasp of the basics."
    else:
        badge = "🥉 Beginner Voter"
        feedback = "Great start! Keep learning with VoteSaathi."
        
    return QuizSubmitResponse(
        score=score,
        total=total,
        badge=badge,
        feedback=feedback
    )
