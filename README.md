# Vectorless RAG (PageIndex)

A reasoning-based Retrieval-Augmented Generation (RAG) system that mimics human document navigation. Instead of using traditional vector databases and semantic similarity, this system uses a dynamic, iterative reasoning process to navigate a JSON-based hierarchical structure (Table of Contents).

## ✨ Features

- **Reasoning-based Retrieval**: Iteratively decides where to look next based on the evolving context of the question.
- **Interactive UI**: A modern, unique dark-themed dashboard (Black, Red, White) for seamless document interaction.
- **Hierarchical Indexing**: Represents documents as a tree structure (PageIndex), preserving semantic integrity.
- **In-Context Index**: Operates directly within the LLM's active reasoning context.
- **No Vector DB Required**: Completely eliminates the need for embedding and vector search.
- **Process Visualization**: Real-time visualization of the reasoning engine's traversal path and logic.

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Node.js & npm (for the frontend)
- Hugging Face API Key (provided in `.env`)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd vectorless-RAG
   ```

2. **Backend Setup**:
   ```bash
   # Create and activate venv
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   
   # Install dependencies
   pip install -r requirements.txt
   ```

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend**:
   ```bash
   # From the root directory
   python main.py
   ```

2. **Start the Frontend**:
   ```bash
   # From the frontend directory
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## 🛠️ Technology Stack

- **Backend**: FastAPI, Mistral-7B (via Hugging Face), PyMuPDF.
- **Frontend**: React, Tailwind CSS, Framer Motion, Lucide Icons.

## 📝 License

This project is open-source and available under the MIT License.
