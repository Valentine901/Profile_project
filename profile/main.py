from sqlalchemy.orm import Session 
from fastapi import Depends, HTTPException, APIRouter , FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from profile_endpoint import router
from database import Base, engine 

Base.metadata.create_all(bind=engine)
app = FastAPI()
app.include_router(router)

app.mount("/media", StaticFiles(directory="media") ,name="media" )

app.add_middleware(
    CORSMiddleware, 
    allow_origins=["http://localhost:5173"],
    allow_credentials=True, 
    allow_methods=["*"],
    allow_headers=["*"], 
)