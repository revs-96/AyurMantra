from pydantic import BaseModel

class AyurvedaTopicBase(BaseModel):
    title: str
    content: str

class AyurvedaTopicCreate(AyurvedaTopicBase):
    pass

class AyurvedaTopicResponse(AyurvedaTopicBase):
    id: int

    class Config:
        orm_mode = True
