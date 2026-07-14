from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.deployment import router
from database import engine
from db_models import Base

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="DeployHub API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "application": "DeployHub",
        "version": "1.0.0",
        "status": "Running"
    }


app.include_router(router)