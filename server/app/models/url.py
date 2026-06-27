from app.db.database import Base
from sqlalchemy import Column , String , Integer , ForeignKey
from sqlalchemy.orm import relationship

class UrlModel(Base):

    __tablename__ = "urls"

    id = Column(Integer , primary_key=True , index=True)
    url = Column(String)
    title = Column(String)
    description = Column(String)
    image = Column(String)
    site_name = Column(String)

    user_id = Column(Integer , ForeignKey("users.id"))
    
    user = relationship("UserModel" , back_populates = "urls")