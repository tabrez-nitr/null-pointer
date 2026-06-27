from fastapi import APIRouter , status , Depends , HTTPException 
from app.dependencies.auth import get_current_user
from app.db.database import get_db
from sqlalchemy.orm import Session
from app.models.user import UserModel
from app.models.url import UrlModel
from app.schemas.urls import UrlSchema
from dotenv import load_dotenv
import os 
import requests
from urllib.parse import quote

load_dotenv()



router = APIRouter()

@router.post("/new" , status_code=status.HTTP_201_CREATED)
def  create_url(user_url : UrlSchema , db : Session = Depends(get_db) , curr_user : UserModel = Depends(get_current_user)):
       

  url = quote(user_url.url , safe="")
  print(url)
    
  app_id = os.getenv("OPEN_GRAPH_API_ID")
  
  response = requests.get(
        f'https://opengraph.io/api/3.0/site/{url}',
        params={'app_id':app_id}
    )
  data = response.json()
  data = data["hybridGraph"]


    
  new_url = UrlModel(
        url = user_url.url,
        user_id = curr_user.id,
        title = data.get("title") or "",
        description = data.get("description") or "",
        image = data.get("image") or "",
        site_name = data.get("site_name") or ""
      )
     
  db.add(new_url)
  db.commit()
  db.refresh(new_url)
   
  return {
        "message" : "url created successfully",
        "url" : new_url
      }





@router.get("/all" ,status_code=status.HTTP_200_OK)
def all_urls(db : Session = Depends(get_db) , curr_user : UserModel = Depends(get_current_user)):
    return {
        "message" : "all urls fetched successfully",
        "urls" : curr_user.urls
    }




@router.delete("/delete/{id}" , status_code=status.HTTP_200_OK)
def delete_url(id : int , db : Session = Depends(get_db) , curr_user : UserModel = Depends(get_current_user)):
    
    url = db.query(UrlModel).filter(
        UrlModel.id == id , 
        UrlModel.user_id == curr_user.id
    )

    if not url.first():
        raise HTTPException(
            status_code = status.HTTP_404_NOT_FOUND,
            detail = "URL not found"
        )
    url.delete()
    db.commit()

    return {
        "message" : "delete successful"
    }





    