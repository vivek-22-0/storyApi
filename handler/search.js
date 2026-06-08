import { db } from "../config/database.js";
import stories from "./stories.js";


const search = async (req, res) => {
    const limit = Number(req.query.limit) || 10;
    const category = req.query.category || 'random'
    const search = req.query.p || 'random'

    if (limit > 20) {
        return res.status(400).json({
            sucess: false,
            message: "Maximum limit is 20"
        })
    }

    if (search === 'random') {
        return res.status(400).json({
            sucess: false,
            message: "Must enter the search text in 'p' parameter"
        })
    }

    const result = await getData(category, search, limit)

    if (result.length === 0) {
        return res.status(404).json({
            sucess: false,
            message: "Story Not Found"
        })
    }

    res.json({
        sucess: true,
        message: "Story Found",
        storyCount: result.length,
        stories: result
    })

}

export default search

//getData 

const getData = async (category, search, limit) => {
    if (category === 'random') {
        return await db.collection('storyData').aggregate([
            {
                $match: {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                }
            },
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
                category,
                title: {
                    $regex:search,
                    $options:"i"
                }
            }
        },
        {
            $sample: {
                size: limit
            }
        }
    ]).toArray()
}