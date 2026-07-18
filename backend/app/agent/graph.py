import os
from dotenv import load_dotenv

load_dotenv()

from langchain_groq import ChatGroq
from langgraph.prebuilt import create_react_agent

from app.agent.tools import (
    log_interaction_tool,
    edit_interaction_tool,
    search_interaction_tool,
    generate_followup_tool,
    summarize_interaction_tool,
)

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
)

tools = [
    log_interaction_tool,
    edit_interaction_tool,
    search_interaction_tool,
    generate_followup_tool,
    summarize_interaction_tool,
]

from langchain_core.messages import SystemMessage


system_prompt = """
You are an AI Healthcare CRM Assistant.

Your responsibilities:

1. Log HCP interactions into database.
2. Search previous interactions.
3. Generate follow-up plans.
4. Summarize interactions.

When logging an interaction:
- Always extract:
  - HCP name
  - Interaction type
  - Topics discussed
  - Sentiment
  - Outcomes
  - Follow-up

After using tools, give a clear final response.

Example:

Interaction Logged Successfully ✅

HCP:
Dr Kumar

Topic:
Diabetes medicine discussion

Sentiment:
Positive

Outcome:
Doctor showed interest

Follow-up:
Schedule meeting after 2 weeks
"""


agent = create_react_agent(
    llm,
    tools,
)