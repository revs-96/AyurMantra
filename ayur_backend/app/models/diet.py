from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class DietPlan(Base):
    __tablename__ = "diet_plans"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    recommendations = Column(Text, nullable=False)
