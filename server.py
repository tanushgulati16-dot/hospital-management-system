#!/usr/bin/env python3
from http.server import SimpleHTTPRequestHandler, HTTPServer
import os

class CORSRequestHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def guess_type(self, path):
        if path.endswith('.js'):
            return 'application/javascript'
        return super().guess_type(path)

if __name__ == '__main__':
    port = 3000
    os.chdir('c:/Users/TANUSH YASHVI/OneDrive/Desktop/hospitals site')
    server = HTTPServer(('localhost', port), CORSRequestHandler)
    print(f'Server running at http://localhost:{port}/')
    server.serve_forever()
