import os
import json
from datetime import datetime
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
)



def extract_interaction(text: str):

    prompt = f"""

You are an HCP CRM AI Assistant.

Analyze the healthcare professional interaction and extract structured information.

Return ONLY a valid JSON object.

Format:

{{
    "hcp_name": "",
    "interaction_type": "",
    "date": "",
    "time": "",
    "attendees": "",
    "topics_discussed": "",
    "materials_shared": "",
    "sentiment": "",
    "outcomes": "",
    "follow_up": "",
    "ai_summary": "",
    "recommendation": ""
}}


Rules:

- Return ONLY JSON.
- Do not use markdown.
- Do not add explanations outside JSON.

Date rules:
- If user says "Today", convert it to today's date.
- If no date is mentioned, leave empty.

Time rules:
- If no time is mentioned, leave empty.

Outcome rules:
- Extract the final result of the discussion.
- Examples:
  "Doctor showed interest"
  "Product information requested"
  "Follow-up agreed"

Summary rules:
- Create a short professional CRM summary.
- Mention HCP, discussion topic, sentiment and outcome.

Recommendation rules:
- Suggest the next business action.
- Example:
  "Schedule follow-up meeting after 2 weeks."
  "Share additional clinical materials."


Interaction:

{text}

"""


    try:

        response = llm.invoke(prompt)


        print("========== RAW RESPONSE ==========")
        print(response.content)
        print("==================================")


        clean_json = (
            response.content
            .replace("```json", "")
            .replace("```", "")
            .strip()
        )


        data = json.loads(clean_json)



        # Convert Today to current date

        if (
            data.get("date", "").strip().lower() == "today"
            or data.get("date", "").strip() == ""
        ):

            data["date"] = datetime.now().strftime("%d/%m/%Y")



        # Keep time empty if not provided

        # Auto-fill current time if AI didn't return one
        if not data.get("time"):

           data["time"] = datetime.now().strftime("%H:%M")

      



        return data



    except Exception as e:


        print("========== ERROR ==========")
        print(e)
        print("===========================")


        raise