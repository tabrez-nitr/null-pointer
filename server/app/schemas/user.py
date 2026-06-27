from pydantic import BaseModel 

class newUser(BaseModel):
    name : str 
    email : str 
    password : str 

class loginUser(BaseModel):
    email : str 
    password : str 