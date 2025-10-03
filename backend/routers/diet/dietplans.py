from fastapi import APIRouter,Depends
from auth_utils import get_current_user
from typing import List
from schema import DietPlansshow
from models import DietPlan
from sqlalchemy.orm import Session
from database import get_db


router = APIRouter(prefix="/diet", tags=["diet"])



@router.get("/all",response_model=List[DietPlansshow])
async def get_all_plans(current_user = Depends(get_current_user),db: Session = Depends(get_db)):
    plans = db.query(DietPlan).filter(DietPlan.user_id == current_user.id).all()
    return plans 
