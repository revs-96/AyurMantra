from pydantic import BaseModel

class VideoResourceBase(BaseModel):
    title: str
    url: str
    description: str | None = None

class VideoResourceCreate(VideoResourceBase):
    pass

class VideoResourceResponse(VideoResourceBase):
    id: int

    class Config:
        orm_mode = True
