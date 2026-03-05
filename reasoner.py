from huggingface_hub import InferenceClient
import os
from dotenv import load_dotenv
from typing import List, Tuple
from models import PageNode
from prompts import SYSTEM_PROMPT, NAVIGATION_PROMPT, EXTRACTION_PROMPT, ANSWER_PROMPT

load_dotenv()

from huggingface_hub import InferenceClient
import os

client = InferenceClient(
    model="meta-llama/Meta-Llama-3-8B-Instruct",
    token=os.getenv("HUGGINGFACE_API_KEY")
)

def query_huggingface(prompt: str, max_new_tokens: int = 500) -> str:
    try:
        response = client.chat_completion(
            messages=[
                {"role": "system", "content": "You are a helpful AI assistant."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=max_new_tokens,
            temperature=0.3
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"Error: {str(e)}"

class ReasoningEngine:
    def __init__(self, root_node: PageNode):
        self.root = root_node
        self.visited_nodes = []
        self.gathered_context = []

    def get_toc_summary(self, node: PageNode) -> str:
        summary = []
        for sub in node.sub_nodes:
            summary.append(f"- ID: {sub.node_id} | Title: {sub.title} | Summary: {sub.summary[:100]}...")
        return "\n".join(summary)

    def run(self, question: str, max_iterations: int = 5) -> Tuple[str, str, List[str]]:
        steps = []
        current_node = self.root
        
        for i in range(max_iterations):
            steps.append(f"Iteration {i+1}: Navigating ToC...")
            toc_summary = self.get_toc_summary(self.root) 
            
            # 1. Select Section
            nav_prompt = NAVIGATION_PROMPT.format(question=question, toc_summary=toc_summary)
            nav_response = query_huggingface(nav_prompt)
            steps.append(f"LLM Reasoning: {nav_response.strip()}")
            
            # Simple parsing of node_id (look for 'Selected Node ID: ')
            try:
                selected_id = nav_response.split("Selected Node ID:")[-1].strip().split("\n")[0].strip()
            except:
                selected_id = "NONE"
                
            if selected_id == "NONE" or selected_id not in [n.node_id for n in self.root.sub_nodes]:
                steps.append("No relevant section found or end of search.")
                break
                
            target_node = next(n for n in self.root.sub_nodes if n.node_id == selected_id)
            if selected_id in self.visited_nodes:
                steps.append(f"Already visited {selected_id}. Stopping to avoid loop.")
                break
            
            self.visited_nodes.append(selected_id)
            
            # 2. Extract Info
            steps.append(f"Extracting content from {target_node.title}...")
            extract_prompt = EXTRACTION_PROMPT.format(
                question=question, 
                node_title=target_node.title, 
                node_content=target_node.content
            )
            extract_response = query_huggingface(extract_prompt)
            
            # Parse extraction
            try:
                info = extract_response.split("Extracted Info:")[-1].split("Is Sufficient:")[0].strip()
                is_sufficient = "YES" in extract_response.split("Is Sufficient:")[-1].split("\n")[0].upper()
            except:
                info = extract_response
                is_sufficient = False
                
            self.gathered_context.append(f"Source: {target_node.title}\nContent: {info}")
            steps.append(f"Extraction Result: {info[:200]}...")
            
            if is_sufficient:
                steps.append("Information is sufficient. Generating final answer.")
                break
        
        # 3. Final Answer
        final_prompt = ANSWER_PROMPT.format(question=question, context="\n\n".join(self.gathered_context))
        full_answer = query_huggingface(final_prompt)
        
        # Extract concise answer if possible (after "**Answer**:" or "Answer:")
        final_answer = full_answer
        if "**Answer**:" in full_answer:
            final_answer = full_answer.split("**Answer**:")[-1].strip()
        elif "Answer:" in full_answer:
            final_answer = full_answer.split("Answer:")[-1].strip()
        
        return full_answer, final_answer, steps
