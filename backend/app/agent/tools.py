from datetime import datetime
from app.database import SessionLocal
from app.models.interaction import Interaction



# ===============================
# TOOL 1: LOG INTERACTION
# ===============================
def log_interaction_tool(
    hcp_name: str,
    interaction_type: str = "Visit",
    date: str = "",
    time: str = "",
    attendees: str = "",
    topics_discussed: str = "",
    materials_shared: str = "",
    sentiment: str = "",
    outcomes: str = "",
    follow_up: str = ""
):
    """
    Log a new HCP interaction into the database.
    """

    print("========== AI DATA RECEIVED ==========")

    data = {
        "hcp_name": hcp_name,
        "interaction_type": interaction_type,
        "date": date,
        "time": time,
        "attendees": attendees,
        "topics_discussed": topics_discussed,
        "materials_shared": materials_shared,
        "sentiment": sentiment,
        "outcomes": outcomes,
        "follow_up": follow_up
    }

    # Auto-fill today's date if AI doesn't provide one
    if not data["date"]:
        data["date"] = datetime.now().strftime("%d/%m/%Y")

    # Capitalize sentiment
    if data["sentiment"]:
        data["sentiment"] = data["sentiment"].capitalize()

    print(data)
    print("=====================================")

    db = SessionLocal()

    interaction = Interaction(**data)

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    db.close()

    return {
        "status": "Interaction logged successfully",
        "interaction_id": interaction.id
    }


# ===============================
# TOOL 2: EDIT INTERACTION
# ===============================

def edit_interaction_tool(
    interaction_id: int,
    updates: dict
):
    """
    Edit an existing HCP interaction.
    """


    db = SessionLocal()


    interaction = (
        db.query(Interaction)
        .filter(
            Interaction.id == interaction_id
        )
        .first()
    )


    if not interaction:

        db.close()

        return {
            "error": "Interaction not found"
        }



    # Convert AI fields

    if "interaction_details" in updates:
        updates["topics_discussed"] = updates.pop(
            "interaction_details"
        )


    if "outcome" in updates:
        updates["outcomes"] = updates.pop(
            "outcome"
        )


    if "follow_up_details" in updates:
        updates["follow_up"] = updates.pop(
            "follow_up_details"
        )



    for key, value in updates.items():

        if hasattr(interaction, key):

            setattr(
                interaction,
                key,
                value
            )



    db.commit()

    db.refresh(interaction)

    db.close()


    return {
        "status": "Interaction updated successfully"
    }




# ===============================
# TOOL 3: SEARCH INTERACTION
# ===============================

def search_interaction_tool(hcp_name: str):
    """
    Search all interactions for a Healthcare Professional.
    """


    db = SessionLocal()


    interactions = (
        db.query(Interaction)
        .filter(
            Interaction.hcp_name.ilike(
                f"%{hcp_name}%"
            )
        )
        .all()
    )


    db.close()



    if not interactions:

        return {
            "status": "No interactions found."
        }



    results = []


    for interaction in interactions:

        results.append({

            "id": interaction.id,

            "hcp_name": interaction.hcp_name,

            "date": interaction.date,

            "topics": interaction.topics_discussed,

            "sentiment": interaction.sentiment

        })


    return results





# ===============================
# TOOL 4: GENERATE FOLLOW UP
# ===============================

def generate_followup_tool(summary: str):
    """
    Generate a professional follow-up plan for an HCP interaction.
    """


    return {

        "follow_up": f"""

Interaction Summary:

{summary}


Recommended Next Steps:


1. Share requested clinical materials.

2. Schedule follow-up meeting after 2 weeks.

3. Send product brochure.

4. Answer pending medical questions.


Status:
Follow-up generated successfully.

"""

    }





# ===============================
# TOOL 5: SUMMARIZE INTERACTION
# ===============================

def summarize_interaction_tool(text: str):
    """
    Summarize an HCP interaction.
    """


    return {

        "summary": f"""

Interaction Summary:


{text}



Key Points:


• Doctor interaction recorded.

• Discussion topics captured.

• Sentiment analyzed.

• Ready for CRM storage.

"""

    }