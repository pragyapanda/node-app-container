const http = require('http');
const fs = require('fs');
const path = require('path');

const DEFAULT_INDEX = path.join(__dirname, 'index.html');

function createServer(indexPath = DEFAULT_INDEX) {
    return http.createServer((request, response) => {
        fs.readFile(indexPath, (error, data) => {
            if (error) {
                response.writeHead(404, { 'Content-Type': 'text/plain' });
                response.end('AWW SNAP! File not found!');
                return;
            }
            response.writeHead(200, { 'Content-Type': 'text/html' });
            response.end(data);
        });
    });
}

if (require.main === module) {
    const port = process.env.PORT || 8888;
    createServer().listen(port, () => {
        console.log(`Listening on port ${port}`);
    });
}

module.exports = { createServer };
