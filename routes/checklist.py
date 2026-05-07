from fastapi import APIRouter, HTTPException, Request
from models.schemas import ChecklistRequest, ChecklistResponse, ChecklistItem
import logging
import json
import os

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/generate", response_model=ChecklistResponse)
async def generate_checklist(request: ChecklistRequest, fastapi_request: Request):
    """
    Generates a personalized document checklist based on state and voter type.
    """
    try:
        # Get rules from app state (loaded during startup)
        rules = fastapi_request.app.state.document_rules
        state_rule = next((r for r in rules if r["state"] == request.state), None)
        if not state_rule:
            state_rule = next((r for r in rules if r["state"] == "Default"), rules[0])

        checklist = []
        
        # Primary ID
        checklist.append(ChecklistItem(
            category="Identity",
            item=state_rule["primary_id"][0],
            required=True,
            icon="🪪",
            note="Your primary voter identification."
        ))
        
        # Alternate IDs
        for alt in state_rule["alternate_ids"][:3]: # Show top 3
            checklist.append(ChecklistItem(
                category="Alternative Identity",
                item=alt,
                required=False,
                icon="📄",
                note="Accepted if EPIC is not available."
            ))
            
        # Voter Type Specifics
        if request.voter_type == "First-time":
            checklist.append(ChecklistItem(
                category="Registration",
                item="Voter Information Slip",
                required=False,
                icon="📝",
                note="Helpful for finding your name in the roll."
            ))
        elif request.voter_type == "Senior Citizen":
            checklist.append(ChecklistItem(
                category="Assistance",
                item="Form 12D (if opting for home voting)",
                required=False,
                icon="🏠",
                note="Senior citizens (80+) can opt for postal ballots."
            ))

        reminders = [
            "Check your name in the electoral roll before Polling Day.",
            "No mobile phones allowed inside the polling booth.",
            "Carry a bottle of water and wear comfortable clothes."
        ]
        
        return ChecklistResponse(
            checklist=checklist,
            state_notes=state_rule["special_notes"],
            important_reminders=reminders
        )
    except Exception as e:
        logger.error(f"Checklist generation error: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate checklist")
