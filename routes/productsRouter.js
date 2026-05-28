const express = require('express');
const router = express.Router();

router.get('/', (req, res)=>{
    res.send("product routes is working!!");

})


module.exports = router;