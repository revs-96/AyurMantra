from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class VideoResource(Base):
    __tablename__ = "video_resources"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    url = Column(String, nullable=False)
    description = Column(Text, nullable=True)
