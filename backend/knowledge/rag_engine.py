import os
import glob
from typing import List, Dict, Any
import re

class KnowledgeBaseRAG:
    """
    Índice local de documentos de fuentes identificables. No requiere una API externa.
    """
    def __init__(self, docs_dir: str | None = None):
        self.docs_dir = docs_dir or os.path.join(os.path.dirname(__file__), "docs")
        self.chunks: List[Dict[str, Any]] = []
        self._load_and_chunk_documents()

    def _load_and_chunk_documents(self):
        files = sorted(glob.glob(os.path.join(self.docs_dir, "verified_*.md")))
        for file_path in files:
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            
            # Dividir en secciones según encabezados
            sections = content.split("### ")
            for sec in sections:
                sec_text = sec.strip()
                if not sec_text or "Fuente:" not in sec_text:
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
        query_words = set(re.findall(r"[\w]{4,}", query.lower()))
        scored = []

        for chunk in self.chunks:
            text = (chunk["title"] + " " + chunk["content"]).lower()
            # Puntuación basada en solapamiento de términos clave financieros
            score = sum(1 for w in query_words if w in text)
            scored.append((score, chunk))

        scored.sort(key=lambda x: x[0], reverse=True)
        top_chunks = [f"Fuente local: {c['source']}\n{c['content']}" for score, c in scored[:top_k] if score > 0]
        return "\n\n---\n\n".join(top_chunks)

if __name__ == "__main__":
    rag = KnowledgeBaseRAG()
    sample_q = "¿Qué opinan los profesionales de los dark pools y el slippage en subastas?"
    ctx = rag.search_relevant_context(sample_q)
    print("Contexto Recuperado:\n", ctx)
