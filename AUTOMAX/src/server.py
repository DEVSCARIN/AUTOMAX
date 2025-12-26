import http.server
import socketserver
import os
from urllib.parse import parse_qs, urlparse

PORT = 8000
DOCS_FOLDER = "docs"

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith("/buscar"):
            query = parse_qs(urlparse(self.path).query)
            termo = query.get("termo", [""])[0].lower()
            resultados = []

            for filename in os.listdir(DOCS_FOLDER):
                if filename.endswith(".html"):
                    with open(os.path.join(DOCS_FOLDER, filename), "r", encoding="utf-8") as f:
                        conteudo = f.read().lower()
                        if termo in conteudo:
                            resultados.append(filename)

            self.send_response(200)
            self.send_header("Content-type", "application/json")
            self.end_headers()
            self.wfile.write(str(resultados).encode())
        else:
            super().do_GET()

# Define a pasta base para servir arquivos
os.chdir(".")  # raiz do projeto
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Servidor rodando na porta {PORT}")
    httpd.serve_forever()
