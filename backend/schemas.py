
from pydantic import BaseModel, Field


class ReviewRequest(BaseModel):
    code: str = Field(min_length=1, max_length=12000)
    repository: str = "demo-repo"


class LearningRequest(BaseModel):
    repository: str
    bug_description: str
    verified_fix: str
