#!/usr/bin/env bash

# Detener procesos en caso de salir (Ctrl+C)
cleanup() {
  echo ""
  echo "Deteniendo servicios de TRADIA..."
  kill 0 2>/dev/null || true
  exit 0
}
trap cleanup SIGINT SIGTERM EXIT

echo "=================================================="
echo "Iniciando Plataforma de Trading TRADIA"
echo "=================================================="

# 0. Liberar puertos 8000 y 3000 si quedaron tomados por procesos anteriores
fuser -k 8000/tcp 2>/dev/null || true
fuser -k 3000/tcp 2>/dev/null || true
sleep 1

# 1. Iniciar Backend FastAPI (Puerto 8000)
echo "[1/2] Iniciando Backend FastAPI en http://localhost:8000 ..."
PYTHONPATH=. ./venv/bin/uvicorn backend.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Esperar a que el backend este listo
sleep 2

# 2. Iniciar Frontend Next.js (Puerto 3000)
echo "[2/2] Iniciando Frontend Next.js en http://localhost:3000 ..."
cd frontend && npm run dev &
FRONTEND_PID=$!

echo "=================================================="
echo "Plataforma en funcionamiento:"
echo "Frontend Web: http://localhost:3000"
echo "API Backend:  http://localhost:8000/docs"
echo "Presiona Ctrl + C para detener ambos servicios"
echo "=================================================="

wait
