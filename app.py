"""Servidor local para consolidar jornadas observadas."""
import math
import os
import sqlite3
from contextlib import closing
from datetime import datetime
from pathlib import Path
from typing import Literal
from uuid import UUID

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, model_validator

BASE = Path(__file__).resolve().parent
app = FastAPI(title="Fluxo Augusta", version="1.0")
ROUTES = {"Direta": ["Entrada", "Buffet", "Balança", "Sentou"],
          "Com grill": ["Entrada", "Buffet", "Grill", "Balança", "Sentou"],
          "Buffet livre": ["Entrada", "Buffet", "Sentou"]}


class Event(BaseModel):
    nome: str
    t: datetime


class Visit(BaseModel):
    id: UUID
    rota: Literal["Direta", "Com grill", "Buffet livre"]
    status: Literal["perdida", "completa"]
    eventos: list[Event] = Field(min_length=1, max_length=11)

    @model_validator(mode="after")
    def validate_path(self):
        legacy = ROUTES[self.rota]
        stations = legacy[1:-1]
        detail = ["Entrada", *(f"{action} · {station}" for station in stations
                               for action in ("Chegou", "Iniciou", "Terminou")), "Sentou"]
        steps = [e.nome for e in self.eventos]
        if not any(steps == route[:len(steps)] and (steps == route) == (self.status == "completa")
                   for route in (legacy, detail)):
            raise ValueError("Etapas incompatíveis com o percurso ou status")
        times = [e.t for e in self.eventos]
        if any(t.utcoffset() is None for t in times) or times != sorted(times):
            raise ValueError("Os horários devem ter fuso e ordem cronológica")
        return self


def database():
    conn = sqlite3.connect(os.getenv("FLUXO_DB", str(BASE / "jornadas.sqlite3")))
    conn.execute("CREATE TABLE IF NOT EXISTS visitas (id TEXT PRIMARY KEY, dados TEXT NOT NULL)")
    return conn


app.mount("/assets", StaticFiles(directory=BASE / "assets"), name="assets")


@app.get("/docs/exemplos/pesagens.csv")
def sample_csv():
    return FileResponse(BASE / "docs/exemplos/pesagens.csv", media_type="text/csv")


@app.get("/salao.html")
def salon():
    return FileResponse(BASE / "salao.html")


@app.get("/painel.html")
def field_panel():
    return FileResponse(BASE / "painel.html")


@app.get("/percurso.html")
def animated_route():
    return FileResponse(BASE / "percurso.html")


@app.get("/maquete-3d.html")
def installation_3d():
    return FileResponse(BASE / "maquete-3d.html")


@app.get("/maquete.html")
def installation():
    return FileResponse(BASE / "maquete.html")


@app.get("/index.html")
@app.get("/")
def dashboard():
    return FileResponse(BASE / "index.html")


@app.post("/api/jornadas")
def save(visit: Visit):
    key, payload = str(visit.id), visit.model_dump_json()
    with closing(database()) as conn, conn:
        conn.execute("INSERT OR IGNORE INTO visitas VALUES (?, ?)", (key, payload))
        saved = conn.execute("SELECT dados FROM visitas WHERE id=?", (key,)).fetchone()[0]
        if saved != payload:
            raise HTTPException(409, "ID já associado a outra jornada")
    return {"id": key}


@app.get("/api/resumo")
def report():
    with closing(database()) as conn:
        visits = [Visit.model_validate_json(row[0]) for row in conn.execute("SELECT dados FROM visitas")]
    durations = sorted((v.eventos[-1].t-v.eventos[0].t).total_seconds()
                       for v in visits if v.status == "completa")
    return {"completas": len(durations), "perdidas": len(visits)-len(durations),
            "ate_120s": sum(t <= 120 for t in durations),
            "p90_s": durations[math.ceil(.9*len(durations))-1] if durations else None}
