const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) =>{
    console.log(req.url, req.method);
    //200 = successful request/server
    //res.setHeader('Content-Type', 'json');
    if(req.url === "/"){
        res.write("<h1>Welcome to Home Page</h1>");
        res.write("<body>");
        res.write('<form action="/submit-details" method="Post">');
        res.write('<input type="text" id="name" name="name" placeholder="Enter your name"/><br><br>');
        res.write('<label for="gender">Gender:</label>');
        res.write('<input type="radio" id="male" name="gender" value="male"/>');
        res.write('<label for="male">Male</label>');
        res.write('<input type="radio" id="female" name="gender" value="female"/>');
        res.write('<label for="female">Female</label>');
        res.write('<br><button type="submit">Submit</button>');
        res.write('</form>');
        res.write("</body>");
        return res.end();
    }else if(req.url.toLocaleLowerCase() === "/submit-details" && req.method == "POST"){

        //Reading chunk
        //on means listen karna
        const body = []; //creating array
        req.on('data', chunk => {
            console.log(chunk);
            body.push(chunk);//adding the chunks
        });
        req.on('end', () => {
            //merge the chunk by concat and convert into string bu toString
            const fullBody = Buffer.concat(body).toString();
            console.log(fullBody);
        });

        fs.writeFileSync('user.txt', 'Deepak Bairagi');
        res.statusCode = 302; //302 = redirecting/send another location
        res.setHeader('Location','/');
    }
    //404 = page/url not found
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