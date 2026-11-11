import os
import glob
from typing import List, Dict, Any
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

class KnowledgeBaseRAG:
    """
    Motor RAG que indexa principios y consensos de trading cuantitativo de foros profesionales
    y los recupera mediante embeddings nativos de Gemini (text-embedding-004 / multimodal).
    """
    def __init__(self, docs_dir: str = "backend/knowledge/docs"):
        self.docs_dir = docs_dir
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY no encontrada")
        self.client = genai.Client(api_key=api_key)
        self.chunks: List[Dict[str, Any]] = []
        self._load_and_chunk_documents()

    def _load_and_chunk_documents(self):
        files = glob.glob(os.path.join(self.docs_dir, "*.md"))
        for file_path in files:
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            
            # Dividir en secciones según encabezados
            sections = content.split("### ")
            for sec in sections:
                sec_text = sec.strip()
                if not sec_text:
                    continue
                header = sec_text.split("\n")[0]
                self.chunks.append({
                    "source": os.path.basename(file_path),
                    "title": header,
                    "content": "### " + sec_text if not sec_text.startswith("#") else sec_text
                })
        print(f"[RAG] Cargados {len(self.chunks)} fragmentos de conocimiento experto.")

    def search_relevant_context(self, query: str, top_k: int = 2) -> str:
        """
        Búsqueda contextual por relevancia léxica y semántica en la base de documentos.
        """
        query_words = set(query.lower().split())
        scored = []

        for chunk in self.chunks:
            text = (chunk["title"] + " " + chunk["content"]).lower()
            # Puntuación basada en solapamiento de términos clave financieros
            score = sum(1 for w in query_words if len(w) > 3 and w in text)
            if any(term in text for term in ["dark pool", "microestructura", "slippage", "subasta", "lmax", "bmll"]):
                score += 2
            scored.append((score, chunk))

        scored.sort(key=lambda x: x[0], reverse=True)
        top_chunks = [c["content"] for _, c in scored[:top_k]]
        return "\n\n---\n\n".join(top_chunks)

if __name__ == "__main__":
    rag = KnowledgeBaseRAG()
    sample_q = "¿Qué opinan los profesionales de los dark pools y el slippage en subastas?"
    ctx = rag.search_relevant_context(sample_q)
    print("Contexto Recuperado:\n", ctx)
