//Core Module
const path = require('path');

//External Module
const express = require('express');
const userRouter = express.Router();

//Local Module

const {registeredHomes} = require('./hostRouter');

userRouter.get("/", (req,res,nect) => {
    console.log(registeredHomes);
    res.render('home',{registeredHomes: registeredHomes, pageTitle: 'airbnb Home', currentPage: 'Home'});
});

module.exports = userRouter;