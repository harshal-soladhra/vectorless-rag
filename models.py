from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class PageNode(BaseModel):
    node_id: str
    title: str
    description: Optional[str] = None
    summary: Optional[str] = None
    start_index: Optional[int] = None
    end_index: Optional[int] = None
    metadata: Dict[str, Any] = Field(default_factory=dict)
    sub_nodes: List["PageNode"] = Field(default_factory=list)
    content: Optional[str] = None # For raw content link/reference


class QueryResponse(BaseModel):
    final_answer: str  # Concise answer for frontend
    full_reasoning_answer: str  # Verbose answer with analysis
    reasoning_steps: List[str]
    nodes_visited: List[str]
