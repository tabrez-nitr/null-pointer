from sqlalchemy import create_engine  
from sqlalchemy.orm import  DeclarativeBase , sessionmaker
import os 
from dotenv import load_dotenv 

load_dotenv()


DATABSE_URL = os.getenv("DATABASE_URL")


# create engine 

engine = create_engine(
    DATABSE_URL, 
  
)

SessionLocal  = sessionmaker(
    autocommit = False,
    autoflush = False,
    bind = engine
)
class Base(DeclarativeBase):
    pass 

# generic databse call 

def get_db():
    # create temporary session for db 
    db = SessionLocal() 
    try:
        yield db
    finally : 
        db.close()