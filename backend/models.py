from pydantic import BaseModel


class DeploymentRequest(BaseModel):
    project_id: int
    version: str