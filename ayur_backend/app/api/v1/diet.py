from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.models.diet import DietPlan
from app.schemas.diet import DietPlanCreate, DietPlanResponse

router = APIRouter(prefix="/diet", tags=["Diet"])

@router.post("/", response_model=DietPlanResponse)
def create_diet(diet: DietPlanCreate, db: Session = Depends(get_db)):
    new_diet = DietPlan(title=diet.title, recommendations=diet.recommendations)
    db.add(new_diet)
    db.commit()
    db.refresh(new_diet)
    return new_diet

@router.get("/", response_model=list[DietPlanResponse])
def get_diets(db: Session = Depends(get_db)):
    return db.query(DietPlan).all()
