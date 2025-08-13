const express = require('express')
const mongoose = require('mongoose')
const app = express()
const dotenv = require('dotenv')
const logger = require('morgan')
const cors=require('cors')
dotenv.config()

const trackRoutes=require('./routes/trackRoutes')
app.use(cors({origin:'http://localhost:5173'}))
app.use(express.json())
app.use('/track',trackRoutes)
app.use(logger('dev'))

mongoose.connect(process.env.MOGO)
mongoose.connection.on('connected', () => {
    console.log('connected to mongoDB')
})


app.listen(3000, () => {
    console.log('App is listening')
})