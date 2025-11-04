const express = require("express");
const app = express();

app.use(function(req, res, next){
    console.log("hello from middleware");
    next();
})

app.set("view engine", "ejs");

app.get("/", function (req, res){
    res.render("index", {age:12});
});
app.get("/contact", function (req, res){
    res.render("contact", {name:"Deepak"});
});

app.listen(3000);

