
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from schemas import ReviewRequest, LearningRequest
from review_engine import (
    review_code,
    learn_from_verified_fix
)

app = FastAPI(
    title="MergeMind AI",
    description="AI Code Review with Persistent Team Memory"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "message": "MergeMind AI is running!"
    }


@app.post("/review")
def code_review(request: ReviewRequest):

    try:
        result = review_code(
            request.code,
            request.repository
        )

        return result

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Code review service failed. Check backend logs."
        )


@app.post("/learn")
def learn(request: LearningRequest):

    try:
        learn_from_verified_fix(
            request.repository,
            request.bug_description,
            request.verified_fix
        )

        return {
            "message": "Verified fix stored in team memory."
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to store verified fix."
        )
