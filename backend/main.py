from fastapi import FastAPI
from routers.auth import login,signup,forgetpass
from database import engine
import models
from fastapi.security import OAuth2PasswordBearer
from fastapi.middleware.cors import CORSMiddleware
from routers.diet import plan,dietplans


models.Base.metadata.create_all(bind=engine)


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","http://127.0.0.1:5173"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

app.include_router(signup.router)
app.include_router(login.router)
app.include_router(plan.router)
app.include_router(dietplans.router)
app.include_router(forgetpass.router)







    