"""HTTP API for the React UI backed by the existing RAG services."""

import os
import shutil
import tempfile
from typing import Any, Dict

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from src.ingestion import DocumentIngestionPipeline
from src.llm_client import LLMClient
from src.rag_engine import RAGEngine
from src.study_planner import StudyPlanner
from src.quiz_evaluator import QuizEvaluator

load_dotenv(override=True)

app = FastAPI(title="AI Study Buddy API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_ingestion = DocumentIngestionPipeline(persist_directory="./chroma_db")
_llm = LLMClient(
    provider="Google Gemini",
    api_key=os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY"),
    model_id=os.getenv("GEMINI_MODEL", "gemini-3.6-flash"),
)
_rag = RAGEngine(_ingestion, _llm)
_planner = StudyPlanner(_llm)


class QueryRequest(BaseModel):
    query: str = Field(min_length=1, max_length=4000)
    mode: str = Field(default="strict", pattern="^(strict|eli10|enriched|quiz)$")
    question_count: int = Field(default=10, ge=3, le=30)
    style: str | None = Field(default=None, pattern="^(child|story|highschool|university)$")


class PlanRequest(BaseModel):
    days: int = Field(default=7, ge=1, le=60)
    hours_per_day: float = Field(default=2.0, ge=0.5, le=8)
    study_strategy: str = "balanced"
    student_level: str = "intermediate"
    include_rest_days: bool = False


@app.get("/health")
def health() -> Dict[str, Any]:
    return {"ok": True, "provider": "Google Gemini", "llm_configured": _llm.is_connected()}


@app.get("/documents")
def documents() -> Dict[str, Any]:
    return {"documents": _ingestion.get_all_chunks(limit=100), "stats": _ingestion.get_stats()}


@app.post("/upload")
def upload_document(file: UploadFile = File(...)) -> Dict[str, Any]:
    suffix = os.path.splitext(file.filename or "")[1].lower()
    if suffix not in {".pdf", ".txt", ".md", ".csv", ".json"}:
        raise HTTPException(status_code=400, detail="Only PDF, TXT, MD, CSV, and JSON files are supported.")

    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temporary_file:
            shutil.copyfileobj(file.file, temporary_file)
            temporary_path = temporary_file.name
        with open(temporary_path, "rb") as uploaded_file:
            result = _ingestion.process_and_store(uploaded_file, file.filename or "uploaded_document")
        return {"filename": file.filename, **result, "stats": _ingestion.get_stats()}
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    finally:
        if temporary_path:
            os.unlink(temporary_path)


@app.delete("/documents")
def clear_documents() -> Dict[str, bool]:
    _ingestion.reset_database()
    return {"ok": True}


@app.post("/query")
def query(request: QueryRequest) -> Dict[str, Any]:
    if not _llm.is_connected():
        raise HTTPException(
            status_code=503,
            detail="Gemini is not configured. Add GEMINI_API_KEY to .env and restart the API server.",
        )
    try:
        return _rag.answer_query(
            query=request.query,
            mode=request.mode,
            question_count=request.question_count,
            style=request.style,
        )
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@app.post("/study-plan")
def study_plan(request: PlanRequest) -> Dict[str, Any]:
    chunks = _ingestion.get_all_chunks(limit=40)
    if not chunks:
        raise HTTPException(status_code=400, detail="Upload a syllabus or PDF study material before generating a plan.")
    context = "\n\n".join(chunk["content"] for chunk in chunks)
    return _planner.generate_personalized_plan(
        context_text=context,
        days=request.days,
        hours_per_day=request.hours_per_day,
        study_strategy=request.study_strategy,
        student_level=request.student_level,
        include_rest_days=request.include_rest_days,
    )


@app.post("/quiz/evaluate")
def evaluate_quiz(payload: Dict[str, Any]) -> Dict[str, Any]:
    quiz = payload.get("quiz")
    answers = payload.get("answers", {})
    if not isinstance(quiz, dict) or not isinstance(answers, dict):
        raise HTTPException(status_code=400, detail="quiz and answers are required.")
    return QuizEvaluator.evaluate_quiz(quiz, answers)
