from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.models.video import VideoResource
from app.schemas.video import VideoResourceCreate, VideoResourceResponse

router = APIRouter(prefix="/videos", tags=["Videos"])

@router.post("/", response_model=VideoResourceResponse)
def add_video(video: VideoResourceCreate, db: Session = Depends(get_db)):
    new_video = VideoResource(title=video.title, url=video.url, description=video.description)
    db.add(new_video)
    db.commit()
    db.refresh(new_video)
    return new_video

@router.get("/", response_model=list[VideoResourceResponse])
def list_videos(db: Session = Depends(get_db)):
    return db.query(VideoResource).all()
