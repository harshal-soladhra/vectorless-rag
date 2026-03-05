# Vectorless RAG (PageIndex)

A reasoning-based Retrieval-Augmented Generation (RAG) system that mimics human document navigation. Instead of using traditional vector databases and semantic similarity, this system uses a dynamic, iterative reasoning process to navigate a JSON-based hierarchical structure (Table of Contents).

## ✨ Features

- **Reasoning-based Retrieval**: Iteratively decides where to look next based on the evolving context of the question.
- **Hierarchical Indexing**: Represents documents as a tree structure (PageIndex), preserving semantic integrity.
- **In-Context Index**: Operates directly within the LLM's active reasoning context.
- **Hallucination Protection**: Strict prompting strategy to ensure factual accuracy and reasoning before actions.
- **No Vector DB Required**: Completely eliminates the need for embedding and vector search.

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Hugging Face API Key (provided in `.env`)

### Installation

1. Clone the repository:
   ```bash`
   git clone <repository-url>
   cd vectorless-RAG
   ```

2. Create and activate a virtual environment:
   ```powershell
   # Windows
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. Start the FastAPI server:
   ```bash
   python main.py
   ```

2. Open your browser and navigate to:
   [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### Usage Workflow

1. **Upload & Query**: Use the `/upload-and-query` endpoint. 
   - Upload a PDF file.
   - Provide your `question` as a form field.
2. **Analyze**: View the `reasoning_steps` in the JSON response to see how the model navigated your document and reached the answer.

## 🛠️ Technology Stack

- **FastAPI**: Modern, fast (high-performance) web framework.
- **Mistral-7B (via Hugging Face)**: State-of-the-art open-source LLM for reasoning.
- **PyMuPDF**: High-performance PDF parsing.
- **Pydantic**: Data validation and setting management.

## 📝 License

This project is open-source and available under the MIT License.
