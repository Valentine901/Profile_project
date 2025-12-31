from schemas import ProfileResponse, CreateProfile, UpdateProfile 
from database import get_db 
from sqlalchemy.orm import Session 
from fastapi import Depends, APIRouter, HTTPException, UploadFile, File
import os 
import shutil 


from models import Profile 
router = APIRouter(prefix="/profile")
os.makedirs("media/images/", exist_ok=True)


@router.get("/", response_model=ProfileResponse)
def get_profile(db: Session = Depends(get_db)):
    profile = db.query(Profile).first()

    if not profile:
        raise HTTPException(status_code=404, detail="profile not found")
    return profile

@router.put("/{profile_id}", response_model=ProfileResponse)
def update_Profile( profile_id: int, data: UpdateProfile, db: Session = Depends(get_db)):

    profile_db = db.query(Profile).filter(Profile.id == profile_id).first()


    if not profile_db:
        raise HTTPException(status_code=404, detail="profile not found")
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(profile_db, key, value)
    db.commit()
    db.refresh(profile_db)
    return profile_db 

@router.post("/create_Profile", response_model=ProfileResponse)
def create_profile(data: CreateProfile, db: Session = Depends(get_db)):
    profile = db.query(Profile).first()

    if profile:
        return profile 
    new_profile = Profile(first_name=data.first_name, last_name=data.last_name, bio=data.bio, country=data.country)
    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)
    return new_profile
    
    
@router.post("/profile_upload/", response_model=ProfileResponse)
def upload_profile_image(file: UploadFile = File(...), db: Session = Depends(get_db)):

    profile = db.query(Profile).first()
    if not profile:
        profile = Profile()
        db.add(profile)
        db.commit()
        db.refresh(profile)
    
    path = f"media/images/{file.filename}"

    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    profile.profile_image = f"/media/images/{file.filename}"
    db.commit()
    db.refresh(profile)
    return profile 