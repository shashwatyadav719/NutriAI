from pydantic import BaseModel,EmailStr

class UserCreate(BaseModel):
    username:str
    email:EmailStr
    password:str
    

class UserResponse(BaseModel):
    id:int
    username:str
    email:EmailStr
    

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str


class DietInput(BaseModel):
    height: float
    weight: float
    age:int
    gender:str
    dietPref:str
    goal:str




class DietPlanResponse(BaseModel):
    diet_plan: str


class DietPlansshow(BaseModel):
    id: int
    plan_text: str  

    class Config:
        from_attributes = True

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    email: EmailStr
    otp: str
    new_password: str