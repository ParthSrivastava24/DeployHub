from fastapi import APIRouter, HTTPException
from datetime import datetime

from sqlalchemy.orm import Session

from database import SessionLocal
from db_models import Deployment
from models import DeploymentRequest
from data import projects

router = APIRouter()


@router.get("/projects")
def get_projects():
    return projects


@router.get("/dashboard")
def dashboard():
    db: Session = SessionLocal()

    total = db.query(Deployment).count()

    db.close()

    return {
        "total_projects": len(projects),
        "successful_deployments": total,
        "failed_deployments": 0,
        "active_deployments": 1
    }


@router.post("/deploy")
def deploy_project(request: DeploymentRequest):

    db: Session = SessionLocal()

    deployment = Deployment(
        project_id=request.project_id,
        version=request.version,
        status="Success",
        time=datetime.now().strftime("%d-%m-%Y %H:%M:%S")
    )

    db.add(deployment)
    db.commit()
    db.refresh(deployment)

    db.close()

    return {
        "message": "Deployment Successful",
        "deployment_id": deployment.id
    }


@router.get("/deployments")
def get_deployments():

    db: Session = SessionLocal()

    deployments = db.query(Deployment).all()

    result = []

    for d in deployments:
        result.append({
            "id": d.id,
            "project_id": d.project_id,
            "version": d.version,
            "status": d.status,
            "time": d.time
        })

    db.close()

    return result


@router.post("/rollback/{project_id}")
def rollback(project_id: int):

    db: Session = SessionLocal()

    deployments = (
        db.query(Deployment)
        .filter(Deployment.project_id == project_id)
        .all()
    )

    if len(deployments) < 2:
        db.close()
        raise HTTPException(
            status_code=400,
            detail="Not enough deployments to rollback."
        )

    previous = deployments[-2]

    rollback = Deployment(
        project_id=project_id,
        version=previous.version,
        status="Rollback Success",
        time=datetime.now().strftime("%d-%m-%Y %H:%M:%S")
    )

    db.add(rollback)
    db.commit()

    db.close()

    return {
        "message": "Rollback Successful",
        "rolled_back_to": previous.version
    }