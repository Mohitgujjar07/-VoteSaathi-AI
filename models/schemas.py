from pydantic import BaseModel, Field, validator
from typing import List, Optional, Literal
from uuid import UUID

class ChatRequest(BaseModel):
    session_id: UUID
    user_message: str = Field(..., max_length=1000)
    history: List[dict] = []
    persona: Optional[str] = "general"
    language: str = "en"

class ChatResponse(BaseModel):
    reply: str
    suggestions: List[str]

class TranslateRequest(BaseModel):
    text: str
    target_language: str

class TranslateResponse(BaseModel):
    translated_text: str

class QuizGenerateRequest(BaseModel):
    difficulty: Literal["beginner", "intermediate", "expert"]
    category: str
    session_id: str

class QuizQuestion(BaseModel):
    question: str
    options: List[str]
    correct_index: int
    explanation: str

class QuizSubmitRequest(BaseModel):
    session_id: str
    answers: List[int]
    questions: List[QuizQuestion]

class QuizSubmitResponse(BaseModel):
    score: int
    total: int
    badge: str
    feedback: str

class ChecklistRequest(BaseModel):
    state: str
    voter_type: Literal["First-time", "Regular", "Senior Citizen", "PwD", "NRI"]
    election_type: Literal["Lok Sabha", "State Assembly", "Local Body"]

class ChecklistItem(BaseModel):
    category: str
    item: str
    required: bool
    icon: str
    note: str

class ChecklistResponse(BaseModel):
    checklist: List[ChecklistItem]
    state_notes: str
    important_reminders: List[str]

class NotificationSubscribeRequest(BaseModel):
    fcm_token: str
    state: str
    session_id: str

class PersonaDetectResponse(BaseModel):
    persona: Literal["first_timer", "rural_voter", "nri_voter", "general"]
    confidence: float
    detected_language: str
    complexity_level: Literal["simple", "medium", "advanced"]

class NewsArticle(BaseModel):
    title: str
    url: str
    source: str
    published_at: str
    description: str
    category: str

class NewsResponse(BaseModel):
    articles: List[NewsArticle]
    fetched_at: str
    category: str
