from fastapi import FastAPI
from app.api.v1 import users, auth, blog  # import necessary routers cleanly

app = FastAPI()

app.include_router(users.router)
app.include_router(blog.router)
app.include_router(shop.router)
app.include_router(appointments.router)
app.include_router(events.router)
app.include_router(ayurlibrary.router)
app.include_router(video.router)
app.include_router(diet.router)
app.include_router(faq.router)
app.include_router(ai_consultant.router)