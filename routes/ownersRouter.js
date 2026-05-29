const express = require('express');
const router = express.Router();
const ownerModel = require('../models/owner-model');

console.log(process.env.NODE_ENV);


router.get('/', (req, res)=>{
    res.send("owner routes is working!!");
})

router.post('/create', async (req, res)=>{
    if(process.env.NODE_ENV === 'development'){
        let owners = await ownerModel.find();
        if(owners.length > 0){
            return res.status(503).send("Owner Already Exists: Can't Create!!")
        }

        let {name, email, password} = req.body;
        let createdOwner = await ownerModel.create({
            name,
            email,
            password,
        })
        res.status(201).send(createdOwner);
    }
})

module.exports = router;