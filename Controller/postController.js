const posts = require("../Model/postModel");

exports.addPost = async (req, res) => {
    try {
        const { title, username } = req.body;
        const postImage = req.file.filename;
        const userId = req.payload;
        console.log(userId);
        if (!title || !postImage) {
            res.status(406).json("Invalid data !");
        } else {
            const newPost = new posts({
                title,
                postImage,
                userId,
                username
            });

            await newPost.save();
            res.status(200).json(newPost);
        }
    } catch (err) {
        console.log(err);
        res.status(406).json(err);
    }
};

exports.getPosts = async (req, res) => {
    try {
        const userId = req.payload;
        const postList = await posts.find({ userId });
        res.status(200).json(postList);
    } catch (err) {
        console.log(err);
        res.status(406).json(err);
    }
};

exports.deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await posts.findOneAndDelete({ _id: id });
        res.status(200).json(result);
    } catch (err) {
        console.log(err);
        res.status(406).json(err);
    }
};

exports.editPost = async (req, res) => {
    try {
        const userId = req.payload;
        const { postId, username } = req.body;

        const existing = await posts.findOne({ _id: postId });
        if (!existing) {
            return res.status(400).json("Post not found");
        }

        const isAlreadyLiked = existing.like.some((like) => like.userId === userId);

        if (!isAlreadyLiked) {
            existing.like.push({ userId, username });
            await existing.save();
            res.status(200).json({ message: "Like successful", likes: existing.like });
        } else {
            existing.like = existing.like.filter((like) => like.userId !== userId);
            await existing.save();
            res.status(200).json({ message: "Unlike successful", likes: existing.like });
        }

    } catch (err) {
        console.log(err);
        res.status(406).json(err);
    }
};

exports.userFeed = async (req, res) => {
    try {
        const userId = req.payload
        const feed = await posts.find({ userId: { $ne: userId } })
        res.status(200).json(feed)
    } catch (err) {
        console.log(err);
        res.status(406).json(err);
    }
}