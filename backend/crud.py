from sqlalchemy.orm import Session
from models import User
from schema import UserCreate
from auth_utils import hash_password


def create_user(db:Session,user:UserCreate):
    hash_pw = hash_password(user.password)
    new_user = User(username=user.username,email=user.email,password=hash_pw)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

def get_user_by_email(db:Session,email:str):
    return db.query(User).filter(User.email==email).first() 