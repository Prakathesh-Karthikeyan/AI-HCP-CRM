from fastapi import APIRouter
from app.agent.extractor import extract_interaction

router = APIRouter(
    prefix="/ai",
    tags=["AI Assistant"]
)


# ============================
# AI Chat
# ============================
@router.post("/")
def chat(data: dict):

    message = data.get("message", "")

    extracted = extract_interaction(message)

    response = f"""
✅ Interaction analyzed successfully.

The following information has been extracted:

• HCP Name: {extracted.get("hcp_name", "")}
• Interaction Type: {extracted.get("interaction_type", "")}
• Topics Discussed: {extracted.get("topics_discussed", "")}
• Sentiment: {extracted.get("sentiment", "")}
• Follow-up: {extracted.get("follow_up", "")}

Please review the populated fields on the left.

You may edit any information before clicking
'SAVE INTERACTION'.
"""

    return {
        "response": response
    }


# ============================
# AI Extract
# ============================
@router.post("/extract")
def extract(data: dict):

    message = data.get("message", "")

    extracted = extract_interaction(message)

    return extracted