from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import os
import shutil
import uuid

from models import QueryResponse, PageNode
from parser import parse_pdf_to_toc
from reasoner import ReasoningEngine

app = FastAPI(title="Vectorless RAG (PageIndex)")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all. In production, specify the frontend URL.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (not needed for single-step but kept for PageNode structure)
document_store: Dict[str, PageNode] = {}

@app.post("/upload-and-query", response_model=QueryResponse)
async def upload_and_query(file: UploadFile = File(...), question: str = Form(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    file_id = str(uuid.uuid4())
    temp_path = f"temp_{file_id}.pdf"
    
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        # 1. Parse/Index
        toc_tree = parse_pdf_to_toc(temp_path)
        
        # 2. Query
        engine = ReasoningEngine(toc_tree)
        full_answer, final_answer, steps = engine.run(question)
        
        return QueryResponse(
            final_answer=final_answer,
            full_reasoning_answer=full_answer,
            reasoning_steps=steps,
            nodes_visited=engine.visited_nodes
        )
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
