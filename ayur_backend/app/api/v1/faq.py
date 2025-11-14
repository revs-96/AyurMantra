from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.models.faq import FAQ
from app.schemas.faq import FAQCreate, FAQResponse

router = APIRouter(prefix="/faq", tags=["FAQ"])

@router.post("/", response_model=FAQResponse)
def create_faq(faq: FAQCreate, db: Session = Depends(get_db)):
    new_faq = FAQ(question=faq.question, answer=faq.answer)
    db.add(new_faq)
    db.commit()
    db.refresh(new_faq)
    return new_faq

@router.get("/", response_model=list[FAQResponse])
def get_faqs(db: Session = Depends(get_db)):
    return db.query(FAQ).all()
