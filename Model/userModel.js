const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        require: true,
        unique: true
    },
    username: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    about: {
        type: String
    },
    location: {
        type: String
    },
    phone: {
        type: String,
        require: true
    },
    role: {
        type: String
    },
    plan: {
        type: String
    },
    followers: {
        type: Array,
        unique: true,
        default: []
    },
    following: {
        type: Array,
        unique: true,
        default: []
    }, 
    profilePic:{
        type:String
    },
    bgPic:{
        type:String
    }
})

const users = mongoose.model('users', userSchema)
module.exports = users