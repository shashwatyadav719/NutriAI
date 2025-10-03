import random,os,smtplib
from datetime import datetime,timedelta
from dotenv import load_dotenv
from email.mime.text import MIMEText
from fastapi import HTTPException,APIRouter,Depends,status
from database import get_db
from schema import ForgotPasswordRequest,ResetPasswordRequest
from sqlalchemy.orm import Session
from models import User
from redis_config import redis_client
from auth_utils import hash_password

router = APIRouter(prefix="/auth", tags=["auth"])

load_dotenv()
EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")
OTP_EXPIRE_SECONDS = 300

def generate_otp():
    return f"{random.randint(100000, 999999)}"  

def otp_expiry_time():
    return datetime.utcnow() + timedelta(seconds=OTP_EXPIRE_SECONDS)

def send_email(recipient: str, subject: str, body: str):
    
    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = EMAIL_USER
    msg["To"] = recipient

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(EMAIL_USER, EMAIL_PASS)
            server.sendmail(EMAIL_USER, recipient, msg.as_string())
    except Exception as e:
       
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")


@router.post("/forget-password")
def forget_pass(req:ForgotPasswordRequest,db:Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    otp = generate_otp()
    user.otp = otp
    user.otp_expiry = otp_expiry_time()
    db.commit()

    subject = "NutriAI — Password reset OTP"
    body = f"Your OTP is: {otp}\nIt expires in {int((user.otp_expiry - datetime.utcnow()).total_seconds() // 60)} minutes."
    send_email(req.email, subject, body)

    return {"message": "OTP sent to your email"}

@router.post("/reset-password")
def reset_password(req:ResetPasswordRequest,db:Session=Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    if not user.otp or user.otp != req.otp or not user.otp_expiry or user.otp_expiry < datetime.utcnow():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired OTP")

    user.password = hash_password(req.new_password)
    user.otp = None
    user.otp_expiry = None
    db.commit()

    return {"message": "Password reset successfully"}   
