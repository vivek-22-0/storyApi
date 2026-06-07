import express from 'express'
import dotenv from 'dotenv'
import databse from './config/database.js'
import mainHandler from './handler/mainHandler'

dotenv.config()

const app = express()
const { client, db } = await databse()


console.log(process.env.PORT)

mainHandler(app, db)

app.listen(process.env.PORT, (err) => {
    if(err) {
        console.log("server is failed !", err)
        client.close()
    } else {
        console.log(`Server is running on http://localhost:${process.env.PORT}`)
    }
})