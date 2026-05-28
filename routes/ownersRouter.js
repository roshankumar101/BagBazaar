const express = require('express');
const router = express.Router();

router.get('/', (req, res)=>{
    res.send("owner routes is working!!");

})


module.exports = router;