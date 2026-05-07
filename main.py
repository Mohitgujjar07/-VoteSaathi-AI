import os
import json
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, Response
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from dotenv import load_dotenv

from routes import chat, quiz, checklist, translate, news
from services.firebase_service import init_firebase

load_dotenv()

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("VoteSaathiAI")

# Rate limiter
limiter = Limiter(key_func=get_remote_address)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Load JSON data into memory
    logger.info("Initializing VoteSaathi AI...")
    try:
        with open("data/states_districts.json", "r") as f:
            app.state.states_districts = json.load(f)
        with open("data/document_rules.json", "r") as f:
            app.state.document_rules = json.load(f)
        with open("data/election_schedule.json", "r") as f:
            app.state.election_schedule = json.load(f)
        logger.info("Data files loaded successfully.")
    except Exception as e:
        logger.error(f"Failed to load data files: {e}")
        app.state.states_districts = {}
        app.state.document_rules = []
        app.state.election_schedule = []
    
    yield
    # Shutdown logic if any
    logger.info("Shutting down VoteSaathi AI...")

app = FastAPI(
    title="VoteSaathi AI",
    description="आपका चुनाव साथी — India's Smartest Election Companion",
    version="1.0.0",
    lifespan=lifespan
)

# Rate limiting
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS
allowed_origins = json.loads(os.getenv("ALLOWED_ORIGINS", '["*"]'))
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(quiz.router, prefix="/api/quiz", tags=["Quiz"])
app.include_router(checklist.router, prefix="/api/checklist", tags=["Checklist"])
app.include_router(translate.router, prefix="/api/translate", tags=["Translate"])
app.include_router(news.router, prefix="/api/news", tags=["News"])

@app.get("/api/data")
async def get_app_data(request: Request):
    return {
        "states": request.app.state.states_districts,
        "document_rules": request.app.state.document_rules,
        "election_schedule": request.app.state.election_schedule
    }

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "VoteSaathi AI", "version": "1.0.0"}

# Static files
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def serve_index():
    return FileResponse("static/index.html")

# Global error handler
@app.exception_handler(500)
async def internal_server_error(request: Request, exc: Exception):
    logger.error(f"Internal server error: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred. Please try again later."}
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
