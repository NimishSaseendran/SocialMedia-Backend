const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    title: {
        type: String
    },
    postImage: {
        type: String,
        required: true
    },
    like: {
        type: Array,
        default: []
    },
    comment: {
        type: String,
        default: 0
    },
    share: {
        type: Number,
        default: 0
    },
    userId: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    }
})

const posts = mongoose.model('posts', postSchema)
module.exports = posts