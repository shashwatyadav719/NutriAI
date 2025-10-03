from sqlalchemy import Column,Integer,String,ForeignKey,DateTime
from database import Base
from sqlalchemy.orm import relationship

class User(Base):

    __tablename__ = "users"


    id = Column(Integer,primary_key=True,index=True)
    username = Column(String,unique=True,nullable=False,index=True)
    email = Column(String,unique=True,nullable=False,index=True)
    password = Column(String,nullable=False)
    otp = Column(String, nullable=True)
    otp_expiry = Column(DateTime, nullable=True)

    diet_plans = relationship("DietPlan",back_populates="user") 
    

class DietPlan(Base):
    __tablename__ = "diet_plans"
    
    id = Column(Integer,primary_key=True,index=True)   
    user_id  = Column(Integer,ForeignKey("users.id"),nullable=False)    
    plan_text = Column(String,nullable=False)

    user = relationship("User",back_populates="diet_plans")