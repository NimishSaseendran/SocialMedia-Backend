const users = require('../Model/userModel')
const jwt = require('jsonwebtoken')

exports.userReg = async (req, res) => {
    // res.status(200).json('Success')
    console.log(req.body)
    const { email, username, password, phone } = req.body
    if (!email || !username || !password || !phone) {
        res.status(400).json('Invalid Data !!')
    } else {
        const newUser = new users({
            email,
            username,
            password,
            phone,
            about: "",
            location: "",
            role: "user",
            plan: "free",
            followers: [],
            following: [],
            profilePic: "",
            bgPic: ""
        })

        await newUser.save()
        res.status(200).json(newUser)
    }
}

exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const existing = await users.findOne({ email, password })
        if (existing) {
            const token = jwt.sign({ userId: existing._id }, process.env.SECRET_KEY)
            res.status(200).json({
                token,
                username: existing.username,
                about: existing.about,
                plan: existing.plan,
                location: existing.location,
                role: existing.role,
                followers: existing.followers,
                following: existing.following,
                profilePic: existing.profilePic,
                bgPic: existing.bgPic
            })
        } else {
            res.status(400).json('Invalid Email / Password !!')
        }
    }
    catch (err) {
        console.log(err)
        res.status(400).json(err)
    }
}

exports.getProfileDetail = async (req, res) => {
    try {
        const userId = req.payload
        const existing = await users.findById(userId)
        if (existing) {
            res.status(200).json({
                about: existing.about,
                email: existing.email,
                location: existing.location,
                phone: existing.phone,
                profilePic: existing.profilePic,
                bgPic: existing.bgPic
            })
        } else {
            res.status(402).json('Failed to fetch details')
        }
    } catch (err) {
        console.log(err)
        res.status(400).json(err)
    }
}

exports.profileUpdate = async (req, res) => {
    try {
        const id = req.payload
        if (req.files) {
            console.log('if')
            var profilePic = req.files.profilePic[0].filename
            var bgPic = req.files.bgPic[0].filename
            var { about, location, phone } = req.body
            console.log( req.files)
        } else {
            console.log('else', req.files)

            var { profilePic, bgPic, about, location, phone } = req.body

        }

        if (!profilePic || !bgPic || !about || !location || !phone) {
            res.status(406).json('Invalid data !')
        } else {
            const existing = await users.findById({ _id: id })
            existing.profilePic = profilePic
            existing.bgPic = bgPic
            existing.about = about
            existing.location = location
            existing.phone = phone
            await existing.save()
            res.status(200).json(existing)
        }

    } catch (err) {
        console.log(err)
        res.status(400).json(err)
    }
}

exports.allUsers = async (req, res) => {
    try {
        const userId = req.payload
        const allUsers = await users.find({ _id: { $ne: userId } });
        if (allUsers) {
            res.status(200).json(allUsers)
        } else {
            res.status(400).json('Something went wrong')
        }
    } catch (err) {
        console.log(err)
        res.status(400).json(err)
    }
}

exports.addFollowing = async (req, res) => {
    try {
        console.log(req)
        const userId = req.payload;
        const { id, username, name } = req.body;
        if (!id) {
            res.status(400).json('Follower ID is required')
        } else {
            const existing = await users.findOne({ _id: userId });
            if (!existing) {
                res.status(404).json({ message: "User not found" });
            }

            const isAlreadyFollowing = existing.following.some(follow => follow.id === id);

            if (isAlreadyFollowing) {
                res.status(400).json({ message: `You are already following ${username}` });
            } else {
                existing.following.push({ id, username });

                const user = await users.findOne({ _id: id });
                if (!user) {
                    res.status(404).json({ message: "Target user not found" });
                }

                user.followers.push({ id: userId, name });

                await existing.save();
                await user.save();

                res.status(200).json(existing.following[existing.following.length - 1]);
            }
        }


    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "An error occurred while updating followers" });
    }
}

exports.connection = async (req, res) => {
    try {
        const userId = req.payload
        const existing = await users.findOne({ _id: userId })
        if (existing) {
            res.status(200).json({
                following: existing.following,
                followers: existing.followers
            })
        } else {
            res.status(402).json('Failed to fetch details')
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "An error occurred while updating connections" });
    }
}