from fastapi import APIRouter,Depends,HTTPException
from schema import UserResponse,UserCreate
from crud import create_user,get_user_by_email
from database import get_db
from sqlalchemy.orm import Session


router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/signup",response_model=UserResponse)
def signup(user:UserCreate,db:Session = Depends(get_db)):
    if get_user_by_email(db,user.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    return create_user(db,user)  