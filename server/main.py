from fastapi import FastAPI , status
from fastapi.middleware.cors import CORSMiddleware 
from dotenv import load_dotenv 
import os 
from app.routes.notes import router as notes_router
from app.db.database import Base , engine 
from app.routes.user import router as user_router
from app.routes.urls import router as url_router 

load_dotenv()

# bind all models to db 
Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS must be added BEFORE routes so preflight OPTIONS
# requests are handled and Set-Cookie headers are respected
origin = [os.getenv("CLIENT_URL")]

app.add_middleware(
    CORSMiddleware,
    allow_origins  = origin ,
    allow_credentials = True , 
    allow_methods = ["*"] ,
    allow_headers = ["*"] 
)

app.include_router(notes_router , prefix = "/api/notes" , tags=["Notes"])
app.include_router(user_router , prefix = "/api/user" , tags=["User"])
app.include_router(url_router ,  prefix="/api/url" ,tags=["urls"])

@app.get("/", status_code = status.HTTP_200_OK)
def run_server():
    return {
        "message" : " Server is running"
    }



if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )