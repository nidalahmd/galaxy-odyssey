"""Serve the packaged Galaxy Odyssey build on this computer."""
import functools
import http.server
from pathlib import Path
import threading
import webbrowser

root = Path(__file__).resolve().parent / "public"
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
try:
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 8000), handler)
except OSError:
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
url = f"http://127.0.0.1:{server.server_port}/"
print(f"Galaxy Odyssey is running at {url}\nPress Ctrl+C to stop.", flush=True)
threading.Timer(0.5, webbrowser.open, args=(url,)).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
