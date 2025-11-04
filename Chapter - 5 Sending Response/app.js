const http = require("http");

const server = http.createServer((req, res) =>{
    console.log(req.url, req.method, req.headers);
    //res.setHeader('Content-Type', 'json');
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1>Like / Share / Subscibe</h1></body>');
    res.write('</html>');
    res.end();
});

/* server.listen(3000); */
const PORT = 3000;
server.listen(PORT, ()=>{
    console.log(`Server running on address http://localhost:${PORT}`);
});