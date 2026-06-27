from fastapi import APIRouter , Depends, status, HTTPException , Response 
from app.schemas.user import newUser , loginUser
from app.db.database import get_db
from sqlalchemy.orm import Session 
from app.models.user import UserModel
from app.core.security import hash_password , verify_password, create_token
from datetime import datetime , timedelta




router = APIRouter()



# register new user 
@router.post("/register", status_code = status.HTTP_201_CREATED)
def register_newuser(data : newUser , db : Session = Depends(get_db)):
    user_email = data.email
    user = db.query(UserModel).filter(UserModel.email == user_email).first()

    if user :
        raise  HTTPException(
            status_code = 409,
            detail= "user already registered")

     
    hashed_password = hash_password(data.password)
    new_user = UserModel(
        name = data.name,
        email = data.email,
        hashed_password = hashed_password
     
     )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message" : "user created successfully"
     }


# login user 
#
@router.post("/login" , status_code=status.HTTP_200_OK)
def login_user(
    data : loginUser , 
    response : Response,
    db : Session = Depends(get_db) 
    ):


    user = db.query(UserModel).filter(UserModel.email == data.email).first()
    print("1. ",user)

    if not user : 
        raise HTTPException(
            status_code=401,
            detail="user doesn't exists pls register"
        )
    check_password = verify_password(data.password , user.hashed_password)
    print("verify pass word :" , check_password)

    if not check_password :
        raise HTTPException(
            status_code = 401,
            detail = "invalid crendentials"
        )
     
    payload = {
        "email" : user.email,
        "user_id" : user.id,
        "exp" : datetime.utcnow() + timedelta(hours=24)
      }
    token = create_token(payload)

    print("token :" , token)
    
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        max_age=60 * 60 * 24,
        expires=60 * 60 * 24,
        samesite="lax",
        secure=False,
        path="/"
    )

    return {
        "message" : "user logged in successfully"
    }

@router.post("/logout")
def logout(response : Response):
    response.delete_cookie(
        key = "access_token"
    )
    return {"message" : "Logout successful "}