const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const PostRouter = require('./router/PostRouter')
require('dotenv').config()
const session = require('express-session')
const Auth = require('./router/Auth')
const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(session({
    secret: "123456789!@#$%^&*",
    resave: false,

    saveUninitialized: false,
    cookie:{httpOnly: true, maxAge: 1000 * 60 * 2}
}))
app.use(express.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use('/post', PostRouter)
app.use('/auth', Auth)




app.listen(process.env.SERVER_PORT, ()=>{
    console.log('jadi bang', process.env.SERVER_PORT)
})