from fastapi import APIRouter , status , Depends , HTTPException
from app.schemas.notes import notes
from app.db.database import  get_db
from sqlalchemy.orm import Session 
from app.models.notes import NotesModel
from app.dependencies.auth import get_current_user
from app.models.user import UserModel





router = APIRouter()

#new note 
@router.post("/new" , status_code = status.HTTP_201_CREATED)
def create_new_note(data : notes , db  : Session = Depends(get_db), curr_user : UserModel = Depends(get_current_user) ):

    user_id = curr_user.id
    new_notes = NotesModel(
        title = data.title,
        note = data.note,
        user_id = user_id
    )
    db.add(new_notes)
    db.commit()
    db.refresh(new_notes)
    return {
        "message" : "notes created successfully",
        "note" : new_notes
    }

# edit note 
@router.put("/edit/{id}" , status_code = 200)
def edit_note(data : notes , id : int , db : Session = Depends(get_db), curr_user : UserModel = Depends(get_current_user)):
    note = db.query(NotesModel).filter(NotesModel.id == id, NotesModel.user_id == curr_user.id)
    # query object 
    if not note.first():
        
        raise HTTPException(
            status_code = 404 , 
            detail = "Note not found"
        )



    note.update({
        "title" : data.title,
        "note" : data.note
    })
    
    db.commit()
    
    return {
        "message" : "notes updated successfully",
        "note" : note.first()
    }


# delete notes 
@router.delete("/delete/{id}", status_code = status.HTTP_200_OK)
def delete_note(id : int  , db : Session = Depends(get_db), curr_user : UserModel = Depends(get_current_user)):
    
    
    note = (
        db.query(NotesModel).filter(
            NotesModel.id == id ,
            NotesModel.user_id == curr_user.id
        )
    )
    # check if exists
    if not note.first():
        raise HTTPException(
            status_code = 404 , 
            detail = "Note not found"
        )
    note.delete()
    db.commit()
    return {
        "message" : "notes deleted successfully"
    }



# get all notes 
@router.get("/all")
def get_all_notes(db : Session = Depends(get_db) , curr_user : UserModel = Depends(get_current_user)):
    return {
        "notes" : curr_user.notes
    }