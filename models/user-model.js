const mongoose = require('mongoose');


const userSchema = mongoose.Schema({
    name: String,
    email: String,
    password: String,
    contact: Number,
    profilePic: String,
    cart: [
        {type: mongoose.Schema.Types.ObjectId, ref: 'product'}
    ],
    orders: [
        {type: mongoose.Schema.Types.ObjectId, ref: 'product'}
    ]
});


module.exports = mongoose.model('user', userSchema);