from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.interaction import Interaction

from datetime import datetime

router = APIRouter(
    prefix="/interactions",
    tags=["Interactions"]
)


# Create Interaction
@router.post("/")
def create_interaction(
    data: dict,
    db: Session = Depends(get_db)
):

    interaction = Interaction(**data)

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction saved successfully",
        "id": interaction.id
    }


# Get All Interactions
@router.get("/")
def get_interactions(
    db: Session = Depends(get_db)
):

    return db.query(Interaction).all()


# Dashboard Statistics
@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):

    interactions = db.query(Interaction).all()

    total = len(interactions)

    today_date = datetime.now().strftime("%d/%m/%Y")

    today = len([
        i for i in interactions
        if i.date == today_date
    ])

    positive = len([
        i for i in interactions
        if i.sentiment.lower() == "positive"
    ])

    return {
        "total": total,
        "today": today,
        "positive": positive
    }


# Update Interaction
@router.put("/{interaction_id}")
def update_interaction(
    interaction_id: int,
    data: dict,
    db: Session = Depends(get_db)
):

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if not interaction:
        return {
            "message": "Interaction not found"
        }

    for key, value in data.items():
        setattr(interaction, key, value)

    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction updated successfully"
    }


# Delete Interaction
@router.delete("/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if not interaction:
        return {
            "message": "Interaction not found"
        }

    db.delete(interaction)
    db.commit()

    return {
        "message": "Interaction deleted successfully"
    }