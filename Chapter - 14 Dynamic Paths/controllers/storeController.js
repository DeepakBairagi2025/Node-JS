const Home = require("../models/home");

exports.getIndex = (req,res,nect) => {
    Home.fetchAll((registeredHomes) => {
        res.render('store/index',{
            registeredHomes: registeredHomes, 
            pageTitle: 'airbnb Home', 
            currentPage: 'index'
        });
    });
};

exports.getHomes = (req,res,nect) => {
    Home.fetchAll((registeredHomes) => {
        res.render('store/home-list',{
            registeredHomes: registeredHomes, 
            pageTitle: 'Homes List', 
            currentPage: 'Home'
        });
    });
};

exports.getBookings = (req,res,nect) => {
        res.render('store/bookings',{
            pageTitle: 'My Bookings', 
            currentPage: 'bookings'
        });
};

exports.getFavouriteList = (req,res,nect) => {
    Home.fetchAll((registeredHomes) => {
        res.render('store/favourite-list',{
            registeredHomes: registeredHomes, 
            pageTitle: 'My Favourites', 
            currentPage: 'favourites'
        });
    });
};

exports.getHomeDetails = (req,res,nect) => {
    const homeId = req.params.homeId;
    console.log("At home details page", homeId);
    res.render('store/home-detail', {
        pageTitle: 'Home Details', 
        currentPage: 'home-details'
    });
};