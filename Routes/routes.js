const express = require('express')
const userController = require('../Controller/userController')
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const multerMiddleware = require('../Middleware/multerMiddleware')
const postController = require('../Controller/postController')
const messageController = require('../Controller/messageController')

const route = express.Router()

route.post('/reg', userController.userReg)
route.post('/login', userController.userLogin)
route.get('/getprofiledetail', jwtMiddleware, userController.getProfileDetail)
route.put('/updateprofiledetail', jwtMiddleware, multerMiddleware.fields([{ name: 'profilePic', maxCount: 1 }, { name: 'bgPic', maxCount: 1 }]), userController.profileUpdate)
route.get('/getallusers', jwtMiddleware, userController.allUsers)
route.post('/addfollowing', jwtMiddleware, userController.addFollowing)
route.get('/connections', jwtMiddleware, userController.connection)

route.post('/addpost', jwtMiddleware, multerMiddleware.single('postImage'), postController.addPost)
route.get('/getposts', jwtMiddleware, postController.getPosts)
route.delete('/deletepost/:id', jwtMiddleware, postController.deletePost)
route.put('/like', jwtMiddleware, postController.editPost)
route.get('/userfeed', jwtMiddleware, postController.userFeed)



module.exports = route