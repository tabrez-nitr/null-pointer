from passlib.context import CryptContext
from jose import jwt , JWTError
from dotenv import load_dotenv 
import os
load_dotenv()


pwd_context  = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


#function that hash pass word 

def hash_password(password : str):
    return pwd_context.hash(password)


# verify the password 

def verify_password(plain_pasword : str , hashed_password : str) -> bool :
  return pwd_context.verify(plain_pasword,hashed_password)



SECRET_KEY=os.getenv("SECRET_KEY")



def create_token(payload : dict):
    return jwt.encode(payload , key = SECRET_KEY , algorithm="HS256")

def decode_token(token : str): 
    return  jwt.decode(token,key=SECRET_KEY , algorithms=["HS256"])
    
    # return email

