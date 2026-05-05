from pydantic import BaseModel
from datetime import datetime
from typing import Optional


# --- Project Schemas ---

class ProjectBase(BaseModel):
    name: str
    description: str = ""


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None


class ProjectOut(ProjectBase):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}


# --- Task Schemas ---

class TaskBase(BaseModel):
    title: str
    description: str = ""
    # TODO: Add `priority: int = 1` field here
    # TODO: Add `due_date: Optional[datetime] = None` field here

class TaskCreate(TaskBase):
    project_id: int


class TaskUpdate(BaseModel):
    # TODO: Fill in all optional fields a caller can update:
    #   title, description, completed, priority, due_date
    #   All should be Optional with a default of None
    pass


class TaskOut(TaskBase):
    id: int
    completed: bool
    project_id: int
    created_at: datetime

    model_config = {"from_attributes": True}
