const fs = require("fs");
//i dont know about this two so leave it 
/*const { URLSearchParams } = require("url");
const { json } = require("stream/consumers");
 */
const userRequestHandler = ((req, res) =>{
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
            //extract the toString value in keyvalue format ofr better understanding 
            //first comment the line 37 to 45 then againg run it without comment
            //urlseachparams is actual url which you can found in chrome url section
            //when user gave input
            const params = new URLSearchParams(fullBody);
            /* const bodyObject = {};
            for(const [key, val] of params.entries()){
                bodyObject[key] = val;
            } */
           //use either above one or below one which is only one line code
           const bodyObject = Object.fromEntries(params);
            console.log(bodyObject);
            fs.writeFileSync('user.txt', JSON.stringify(bodyObject));
        });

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

//Export the userRequestHandler to use it in run.js file
module.exports = userRequestHandler;