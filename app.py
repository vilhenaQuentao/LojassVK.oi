"""
app.py – Servidor Flask para o Sistema de Gestão Roupas VK
Execução: python app.py
Acesso:   http://localhost:5000
"""
 
from flask import Flask, send_from_directory
import os
 
app = Flask(__name__, static_folder=".")
 
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
 
 
@app.route("/")
def index():
    """Serve a página principal."""
    return send_from_directory(BASE_DIR, "index.html")
 
 
@app.route("/<path:filename>")
def static_files(filename):
    """Serve arquivos estáticos (CSS, JS, imagens, etc.)."""
    return send_from_directory(BASE_DIR, filename)
 
 
if __name__ == "_main_":
    print("=" * 50)
    print("  Roupas VK – Sistema de Gestão")
    print("  Acesse: http://localhost:5000")
    print("  Credenciais: admin@vk.com / admin123")
    print("=" * 50)
    app.run(debug=True, port=5000)