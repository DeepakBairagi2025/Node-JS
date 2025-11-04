const express = require("express");
const app = express();

app.use(function(req, res, next){
    console.log("hello from middleware");
    next();
})

app.set("view engine", "ejs");

app.get("/", function (req, res){
    res.send("hello");
});

app.get("/profile", function (req, res){
    res.send("Naruto");
});
app.get("/profile/:username", function (req, res){
    res.send(`Hello from ${req.params.username}`);
});

app.listen(3000);

