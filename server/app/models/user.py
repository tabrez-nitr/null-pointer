from app.db.database import Base 
from sqlalchemy import Column , Integer , String 
from sqlalchemy.orm import relationship


class UserModel(Base):
    __tablename__ = "users"

    id = Column(Integer , index = True , primary_key = True)
    name = Column(String)
    email = Column(String , unique = True , index = True)
    hashed_password = Column(String)

    notes = relationship(
        "NotesModel",
        back_populates="user"
    )

    urls = relationship(
        "UrlModel",
        back_populates="user"
    )

    
