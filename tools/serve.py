import http.server, os, sys
ROOT = sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a):
        pass
    def send_head(self):
        p = self.path.split('?')[0].split('#')[0]
        if p == '/':
            self.path = '/index.html'
        elif not os.path.splitext(p)[1]:
            f = os.path.join(ROOT, p.lstrip('/').rstrip('/') + '.html')
            if os.path.isfile(f):
                self.path = p.rstrip('/') + '.html'
            else:
                # SPA-style: let the app render unknown article routes for prerendering
                self.path = '/index.html' if os.environ.get('SPA') else p
        return super().send_head()
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[2])), H).serve_forever()
