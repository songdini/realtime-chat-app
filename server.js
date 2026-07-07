const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.wav': 'audio/wav'
};

const server = http.createServer((req, res) => {
    // Parse URL to remove query parameters
    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    let pathname = parsedUrl.pathname;
    
    let filePath = pathname === '/' ? './index.html' : '.' + pathname;
    filePath = path.resolve(__dirname, filePath);
    
    // Safety check to prevent directory traversal
    if (!filePath.startsWith(path.resolve(__dirname))) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('접근 권한이 없습니다.');
        return;
    }

    const extname = path.extname(filePath);
    let contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end('<h1>404 파일을 찾을 수 없습니다.</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end(`서버 에러: ${error.code}`);
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': contentType,
                // Add Cache-Control for local development ease
                'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
            });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`[SyncChat] 서버가 성공적으로 시작되었습니다!`);
    console.log(`주소: http://localhost:${PORT}/`);
    console.log(`브라우저에서 위 링크를 열어 실시간 채팅을 테스트해 보세요.`);
    console.log(`종료하려면 터미널에서 Ctrl+C를 누르세요.`);
});
