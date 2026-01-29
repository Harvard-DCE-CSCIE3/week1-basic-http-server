const http = require('http');
// import http from 'http';

const server = http.createServer(function(req, res) {
    res.writeHead(200);
    res.write("<h1>Hello World</h1>");
    res.end();
});
server.listen(3000, () => console.log('Server running on port 3000'));
