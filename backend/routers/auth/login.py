from fastapi import APIRouter,HTTPException,Depends
from schema import Token,UserLogin
from sqlalchemy.orm import Session
from database import get_db
from models import User
from crud import get_user_by_email
from auth_utils import create_access_token,verify_password

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login",response_model=Token)
def login(form_data:UserLogin,db:Session=Depends(get_db)):
    user = get_user_by_email(db,form_data.email)

    if not user or not verify_password(form_data.password,user.password):           # username and email is same OAuth2PasswordRequestForm dont have email so we used this
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token({"sub":user.email})

    return {"access_token":access_token,"token_type":"bearer"}