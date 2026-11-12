#!/usr/bin/env bash

# Detener procesos en caso de salir (Ctrl+C)
cleanup() {
  trap - EXIT SIGINT SIGTERM
  echo "Deteniendo servicios de TRADIA..."
  [ -n "${BACKEND_PID:-}" ] && kill "$BACKEND_PID" 2>/dev/null || true
  [ -n "${FRONTEND_PID:-}" ] && kill "$FRONTEND_PID" 2>/dev/null || true
  wait 2>/dev/null || true
}
trap cleanup SIGINT SIGTERM EXIT

echo "=================================================="
echo "Iniciando Plataforma de Trading TRADIA"
echo "=================================================="

# 1. Iniciar Backend FastAPI (Puerto 8000)
echo "[1/2] Iniciando Backend FastAPI en http://localhost:8000 ..."
if curl --silent --fail --max-time 2 http://127.0.0.1:8000/health >/dev/null && curl --silent --fail --max-time 2 http://127.0.0.1:8000/api/providers >/dev/null; then
  echo "Backend compatible ya activo en el puerto 8000; se reutiliza."
else
  PYTHONPATH=. ./venv/bin/uvicorn backend.main:app --host 127.0.0.1 --port 8000 &
  BACKEND_PID=$!
  sleep 1
  if ! kill -0 "$BACKEND_PID" 2>/dev/null; then
    echo "No se pudo iniciar el backend. Revisa si el puerto 8000 está ocupado por otra aplicación." >&2
    exit 1
  fi
fi

# 2. Iniciar Frontend Next.js (Puerto 3000)
echo "[2/2] Iniciando Frontend Next.js en http://localhost:3000 ..."
(cd frontend && exec npm run dev) &
FRONTEND_PID=$!

echo "=================================================="
echo "Plataforma en funcionamiento:"
echo "Frontend Web: http://localhost:3000"
echo "API Backend:  http://localhost:8000/docs"
echo "Presiona Ctrl + C para detener ambos servicios"
echo "=================================================="

if [ -n "${BACKEND_PID:-}" ]; then
  wait -n "$BACKEND_PID" "$FRONTEND_PID"
else
  wait "$FRONTEND_PID"
fi
