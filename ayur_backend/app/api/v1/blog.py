from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.dependencies import get_db, get_current_active_user
from app.models.blog import Blog
from app.schemas.blog import BlogCreate, BlogResponse

router = APIRouter(prefix="/blogs", tags=["Blogs"])

@router.post("/", response_model=BlogResponse, status_code=status.HTTP_201_CREATED)
def create_blog(
    blog: BlogCreate, 
    db: Session = Depends(get_db), 
    current_user = Depends(get_current_active_user)  # authenticated user required
):
    new_blog = Blog(title=blog.title, content=blog.content, author_id=current_user.id)
    db.add(new_blog)
    db.commit()
    db.refresh(new_blog)
    return new_blog

@router.get("/", response_model=list[BlogResponse])
def read_blogs(db: Session = Depends(get_db)):
    return db.query(Blog).all()
