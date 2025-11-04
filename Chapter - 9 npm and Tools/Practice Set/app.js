const express = require('express');
const app = express();

app.use((req,res,next) => {
    console.log("First Dummy Middleware", req.url, req.method);
    next();
});
app.use((req,res,next) => {
    console.log("Second Dummy Middleware", req.url, req.method);
    next();
});
/* app.use((req,res,next) => {
    console.log("Third Middleware", req.url, req.method);
    res.send("<h>Welcom to Complete Coding</h>");
});*/
app.get("/",(req,res,next) => {
    console.log("Handling / for GET", req.url, req.method);
    res.send(`<h>Welcom to Complete Coding</h>`);
});

app.get("/contact-us",(req,res,next) => {
    console.log("Handling /contact-us for GET", req.url, req.method);
    res.send(`
        <h>Please give your details here</h>
        <form action="/contact-us" method="POST">
        <input type="text" name="name" placeholder="Enter your name"><br><br>
        <input type="email" name="email" placeholder="Enter your email"><br><br>
        <input type="submit">
        </form>
    `);
});

app.post("/contact-us", (req,res,next) => {
    console.log("Handling /contact-us for POST", req.url, req.method);
    res.send(`<h1>We will contact you shortly</h1>`);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});