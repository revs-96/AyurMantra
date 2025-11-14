from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.models.ayurlibrary import AyurvedaTopic
from app.schemas.ayurlibrary import AyurvedaTopicCreate, AyurvedaTopicResponse

router = APIRouter(prefix="/ayurlibrary", tags=["AyurLibrary"])

@router.post("/", response_model=AyurvedaTopicResponse)
def add_topic(topic: AyurvedaTopicCreate, db: Session = Depends(get_db)):
    new_topic = AyurvedaTopic(title=topic.title, content=topic.content)
    db.add(new_topic)
    db.commit()
    db.refresh(new_topic)
    return new_topic

@router.get("/", response_model=list[AyurvedaTopicResponse])
def get_all_topics(db: Session = Depends(get_db)):
    return db.query(AyurvedaTopic).all()
