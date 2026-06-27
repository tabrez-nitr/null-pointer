from fastapi import Depends , HTTPException , status , Cookie
from sqlalchemy.orm import Session 
from app.db.database import get_db
from app.models.user import UserModel
from app.core.security import decode_token 



# look for bearer token 



def get_current_user(
    access_token : str = Cookie(None),
    db : Session = Depends(get_db)
):
   
  print("ACCESS_TOKEN :" , access_token)
  if not access_token:
    raise HTTPException(
        status_code = 401,
        detail = "login required "
    )

  payload = decode_token(access_token)

  user = (
      db.query(UserModel)
      .filter(UserModel.email == payload["email"])
      .first()
  )

  if not user:
      raise HTTPException(
          status_code=status.HTTP_401_UNAUTHORIZED,
          detail="User not found"
      )

  return user

    