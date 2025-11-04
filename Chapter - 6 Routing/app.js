const http = require("http");

const server = http.createServer((req, res) =>{
    console.log(req.url, req.method, req.headers);
    //res.setHeader('Content-Type', 'json');
    if(req.url === "/"){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Complete Coding</title></head>');
        res.write('<body><h1>Welcome to HomePage</h1></body>');
        res.write('</html>');
        return res.end();
    }else if(req.url ="/product"){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Complete Coding</title></head>');
        res.write('<body><h1>Checkout Products</h1></body>');
        res.write('</html>');
        return res.end();
    }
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