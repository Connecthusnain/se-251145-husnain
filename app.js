// This is my simple Node.js app for the DevOps CI/CD assignment
// Author: Husnain Salamat (SE-251145)

const http = require('http');

const PORT = 3000;

const server = http.createServer(function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! This is Husnain\'s DevOps CI/CD pipeline project.');
});

server.listen(PORT, function () {
    console.log('Server is running on port ' + PORT);
});
