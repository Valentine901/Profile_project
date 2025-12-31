from sqlalchemy import String, Integer, Column 
from database import Base 



class Profile(Base):

    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=True)
    last_name = Column(String, nullable=True)
    bio = Column(String, nullable=True)
    country = Column(String, nullable=True)
    profile_image = Column(String, nullable=True)