from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class AyurvedaTopic(Base):
    __tablename__ = "ayurveda_topics"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    content = Column(Text, nullable=False)
