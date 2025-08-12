const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads')
    },
    filename: (req, file, cb) => {
        const filename = `Image-${Date.now()}-${file.originalname}`
        cb(null, filename)
    }
})


const fileFilter = (req, file, cb) => {
    if (file.mimetype == 'image/jpg' || file.mimetype == 'image/jpeg' || file.mimetype == 'image/png' || file.mimetype == 'image/svg') {
        cb(null, true)
    } else {
        cb(null, false)
        return cb(new Error('Invalid file format. Please Enter file with extension .jpg, .png, .jpeg, .svg'))
    }
}

const multerConfig = multer({
    storage, fileFilter
})

module.exports = multerConfig