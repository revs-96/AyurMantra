from pydantic import BaseModel

class BlogBase(BaseModel):
    title: str
    content: str
    author_id: int

class BlogCreate(BlogBase):
    pass

class BlogResponse(BlogBase):
    id: int

    class Config:
        orm_mode = True
