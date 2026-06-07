import { Collection } from "mongodb";
import { db } from "../config/database.js";


const stories = async (req, res) => {
    const limit = Number(req.query.limit) || 10;
    const category = req.query.category || 'random'
    const page = Number(req.query.page) || 1

    if (limit > 20) {
        return res.status(400).json({
            sucess: false,
            message: "Maximum limit is 20"
        })
    }

    const result = await getdata(category, limit)

    if (result.length === 0) {
        return res.status(404).json({
            sucess: false,
            message: "Story Not Found"
        })
    }

    res.json({
        sucess: true,
        message: "story fiund",
        storyCount: result.length,
        stories: result
    })
}

export default stories;

//get data

const getdata = async (category, limit) => {
    if (category === "random") {
        return await db.collection('storyData').aggregate([
            {
                $sample: {
                    size: limit
                }
            }
        ]).toArray()
    }
    return await db.collection('storyData').aggregate([
        {
            $match: {
                category
            }
        },
        {
            $sample: {
                size: limit
            }
        }
    ]).toArray()
}