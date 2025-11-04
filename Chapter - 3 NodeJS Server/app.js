const http = require("http");

const server = http.createServer((req, res) =>{
    console.log(req);
    process.exit(); //Stope/Exit the server
});

/* server.listen(3000); */
const PORT = 3000;
server.listen(PORT, ()=>{
    console.log(`Server running on address http://localhost:${PORT}`);
});