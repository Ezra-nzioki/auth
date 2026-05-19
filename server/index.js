import express from "express"
import cors from "cors"
import bodyParser from 'body-parser'
import dotenv from "dotenv"
import "dotenv/config"

dotenv.config()

import dbConnect from "./db/db.js"
import auth from './routes/auth.js'



const port=process.env.PORT

const app=express()

//middleware
app.use(bodyParser.json())
app.use(cors)

//routes
app.use('/api',auth)

app.listen(port, () => {
    dbConnect()

    console.log(`Server started on ${port}`);
});