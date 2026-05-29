const express = require('express');
const router = express.Router();
const isLoggedIn = require('../middlewares/isLoggedIn');


router.get('/', (req, res) => {
    let err = req.flash("error");
    res.render('index', {err});
})


router.get('/shop', isLoggedIn, (req, res) => {
    res.render('shop');
})


module.exports = router;