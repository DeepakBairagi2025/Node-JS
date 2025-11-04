//only use for Parsing_Reqest.js
const http = require("http");
const userRequestHandler = require('./Parsing_Request');

const server = http.createServer(userRequestHandler);

/* server.listen(3000); */
const PORT = 3000;
server.listen(PORT, ()=>{
    console.log(`Server running on address http://localhost:${PORT}`);
});

//-----------------------------------------
//out of the code please comment it before| run the code                              |
//----------------------------------------|

//multiple exports using object
module.exports={
    handler : requestHandler,
    extra : "Extra"
};
//Setting multiple properties
module.exports.handler = requestHandler;
module.exports.extra = "Extra";
//Shortcut
exports.handler = requestHandler;
exports.extra = "Extra";

//whatever you use, use the import file this
//use destructure by using { handler }
const { requestHandler } = require('./Parsing_Request');