import express from 'express'
import 'dotenv/config'
import { client } from './config/database.js'
import mainHandler from './handler/mainHandler'
import cors from 'cors'

// dotenv.config()

const app = express()

app.use(cors())


console.log(process.env.PORT)

mainHandler(app)

app.listen(process.env.PORT, (err) => {
    if(err) {
        console.log("server is failed !", err)
        client.close()
    } else {
        console.log(`Server is running on http://localhost:${process.env.PORT}`)
    }
})
