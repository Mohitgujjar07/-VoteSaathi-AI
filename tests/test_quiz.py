import pytest
from httpx import AsyncClient, ASGITransport
from main import app

@pytest.mark.asyncio
async def test_quiz_generate_invalid_difficulty():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.post("/api/quiz/generate", json={
            "difficulty": "insane",
            "category": "Voter Rights",
            "session_id": "test-session"
        })
    assert response.status_code == 422

@pytest.mark.asyncio
async def test_quiz_submit():
    questions = [
        {
            "question": "What is the minimum age to vote in India?",
            "options": ["16", "18", "21", "25"],
            "correct_index": 1,
            "explanation": "The voting age was lowered from 21 to 18 in 1988."
        }
    ]
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.post("/api/quiz/submit", json={
            "session_id": "test-session",
            "answers": [1],
            "questions": questions
        })
    assert response.status_code == 200
    data = response.json()
    assert data["score"] == 1
    assert "badge" in data
