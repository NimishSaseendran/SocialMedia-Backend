const messages = require('../Model/messageModel')

exports.addmessage = async (req, res) => {
    try {
        const { sender, content, time } = req.body
        const userId = req.payload
        if (!sender || !content || !time) {
            res.status(400).json('Invalid data !')
        } else {
            const newMessage = new messages({
                sender, content, time, userId
            })

            await newMessage.save()
            res.status(200).json(newMessage)
        }
    } catch (err) {
        console.log(err)
        res.status(406).json(err)
    }
}