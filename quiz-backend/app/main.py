from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import users, quizEntry, auth
from app.db.db import supabase
from app.utils.autherization import auth_middleware


app = FastAPI()

origins = [
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.middleware("http")(auth_middleware)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(quizEntry.router)


@app.get("/")
def read_root():
    return {"Message": "Welcome to Supabase Hackathon!"}