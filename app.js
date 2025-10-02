const http = require('http');

const server = http.createServer((req, res) => {
    writeHead(200, { 'content-Type': 'html/text' });

})
server.listen(5000);