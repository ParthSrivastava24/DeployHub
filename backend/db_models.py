from sqlalchemy import Column, Integer, String

from database import Base


class Deployment(Base):
    __tablename__ = "deployments"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer)
    version = Column(String)
    status = Column(String)
    time = Column(String)