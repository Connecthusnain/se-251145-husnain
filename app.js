// This is my simple Node.js app for the DevOps CI/CD assignment
// Author: Husnain Salamat (SE-251145)
// Updated for Task 4 - testing that the pipeline runs again automatically on push

const http = require('http');

const PORT = 3000;

const server = http.createServer(function (req, res) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello! My name is Husnain Salamat and this is my DevOps CI/CD pipeline project.');
});

server.listen(PORT, function () {
  console.log('Server is running on port ' + PORT);
});
