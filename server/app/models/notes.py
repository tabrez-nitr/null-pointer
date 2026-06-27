from app.db.database import Base 
from sqlalchemy import Column , Integer , String , ForeignKey
from sqlalchemy.orm import relationship


class NotesModel(Base):
    __tablename__ = "notes"
    
    id = Column(Integer , primary_key= True , index = True )
    title = Column(String)
    note = Column(String)

    user_id = Column(Integer , ForeignKey("users.id") )

    user = relationship(
        "UserModel",
        back_populates="notes"
    )
    
    