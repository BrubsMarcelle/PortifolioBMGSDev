"""Testes do servidor. Rodar com: pytest api"""

import importlib

from fastapi.testclient import TestClient


def carregar_app(monkeypatch, static_dir=None):
    if static_dir is None:
        monkeypatch.delenv("STATIC_DIR", raising=False)
    else:
        monkeypatch.setenv("STATIC_DIR", str(static_dir))
    from api import main

    return importlib.reload(main).app


def test_health(monkeypatch):
    http = TestClient(carregar_app(monkeypatch))
    assert http.get("/api/health").json() == {"status": "ok"}


def test_serve_o_site_e_mantem_o_health(monkeypatch, tmp_path):
    (tmp_path / "index.html").write_text("<app-root></app-root>", encoding="utf-8")
    (tmp_path / "curriculo-bruna-marcelle.pdf").write_bytes(b"%PDF-1.4")
    http = TestClient(carregar_app(monkeypatch, tmp_path))
    assert "<app-root>" in http.get("/").text
    assert http.get("/curriculo-bruna-marcelle.pdf").status_code == 200
    assert http.get("/api/health").json() == {"status": "ok"}


def test_sem_chat_de_ia(monkeypatch):
    http = TestClient(carregar_app(monkeypatch))
    assert http.post("/api/chat", json={}).status_code in (404, 405)
