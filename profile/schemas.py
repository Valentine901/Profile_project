from pydantic import BaseModel 
from typing import Optional 


class ProfileResponse(BaseModel):
    id: int 
    first_name:  Optional[str] = None
    last_name: Optional[str] = None 
    bio: Optional[str] = None 
    country: str | None = None 
    profile_image: Optional[str] = None  

    class Config:
        from_attributes = True 

class CreateProfile(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str]  = None 
    bio: Optional[str]  = None
    country: Optional[str]  = None


class UpdateProfile(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None 
    country: Optional[str] = None 
    bio: Optional[str] = None 

    class Config: 
        from_attributes = True




