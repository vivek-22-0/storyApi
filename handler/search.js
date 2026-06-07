import databse from "../config/database.js";

const { db } = await databse()

const search = async (req, res) => {
    const limit = req.query.limit || 10;
    const category = req.query.category || 'random'
    const page = req.query.page || 1
    const search = req.query.p || 'random'
    res.send("stories/search")
}

export default search