from pydantic import BaseModel

class DietPlanBase(BaseModel):
    title: str
    recommendations: str

class DietPlanCreate(DietPlanBase):
    pass

class DietPlanResponse(DietPlanBase):
    id: int

    class Config:
        orm_mode = True
