const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user-model');

const { generateToken } = require('../utils/generateToken');


const registerUser = async (req, res) => {
    
    if((await userModel.findOne({email: req.body.email}))){
        // alert("User already exist, please login");
        // res.redirect('/login');
        return res.status(401).send("User Already exist");
    }

    try {
        let{ name, email, password, contact} = req.body;

        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(password, salt, async (err, hash) => {
                if(err) return res.send(err.message);
                
                let createdUser = await userModel.create({
                    name,
                    email,
                    password: hash,
                    contact,
                })

                let token = generateToken(createdUser);
                res.cookie("token", token);
                res.send("user created successfully", createdUser);
            })
        })
        
    } catch (err) {
        console.log(err.message);
    }
}

const loginUser = async (req, res) => {
    let {email, password} = req.body;
    let user = await userModel.findOne({email});

    if(user){
        bcrypt.compare(password, user.password, (err, result) => {
            if(err) return res.send(err.message);

            if(result){
                let token = generateToken(user);
                res.cookie('token', token);
                res.send("Login Successfully");
            }
            else res.send("Invalid credentials");
        })
    }
    else res.send("User not exist, please SignUp");
}

const logoutUser = (req, res) => {
    res.cookie('token', '');
    res.redirect('/');
}

module.exports = { registerUser, loginUser, logoutUser };