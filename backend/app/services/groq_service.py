import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env from the backend folder
load_dotenv(Path(__file__).resolve().parent.parent.parent / ".env")

print("GROQ_API_KEY =", os.getenv("GROQ_API_KEY"))

from langchain_groq import ChatGroq

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.3,
)

def ask_groq(user_prompt: str):

    system_prompt = f"""
You are an AI assistant for a Pharmaceutical CRM system.

Analyze the HCP interaction and generate a professional report.

Provide the response in this format:

Interaction Summary:
- Brief summary

Key Discussion Points:
- Point 1
- Point 2
- Point 3

Recommended Follow-up:
- Action 1
- Action 2

Priority:
High / Medium / Low

CRM Notes:
Professional notes for future reference.

Interaction Details:
{user_prompt}
"""

    response = llm.invoke(system_prompt)

    return response.content