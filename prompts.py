# System prompt to define the behavior
SYSTEM_PROMPT = """
You are a highly analytical Reasoning Agent for a Vectorless RAG system. 
Your goal is to answer questions by navigating a document's Table of Contents (ToC) and extracting precise information.

Rules:
1. DO NOT HALLUCINATE. If the information is not in the provided text, say "I don't know".
2. ALWAYS provide reasoning before making a decision.
3. Be skeptical. Verify facts across different sections if needed.
4. Follow the iterative loop: Analyze ToC -> Select Section -> Extract -> Evaluate Sufficiency.
"""

# Prompt for selecting the next node
NAVIGATION_PROMPT = """
Question: {question}

Current Table of Contents (ToC):
{toc_summary}

Thought: Based on the question, which section is most likely to contain the answer? 
Action: Select the most relevant node_id from the ToC above. 
If no section seems relevant, respond with 'NONE'.

Response Format:
Reasoning: <your reasoning here>
Selected Node ID: <node_id>
"""

# Prompt for extracting information from a node
EXTRACTION_PROMPT = """
Question: {question}

Section Content (Node: {node_title}):
---
{node_content}
---

Task: Extract all information relevant to the question from the text above. 
Condition: If the text contains references like "See Appendix X" or "Refer to Section Y", explicitly mention them.

Response Format:
Extracted Info: <relevant content or "None found">
Is Sufficient: <YES or NO>
Reasoning: <Why is it sufficient or what is missing?>
"""

# Final Answer Prompt
ANSWER_PROMPT = """
Question: {question}

Gathered Information:
{context}

Task: Provide a comprehensive and well-supported answer based ONLY on the gathered information.
If the information is insufficient, state exactly what is missing.

Answer:
"""
