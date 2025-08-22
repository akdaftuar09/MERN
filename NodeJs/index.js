console.log("Welcome to NodeJs");

require('dotenv').config()

const express = require('express')
const app = express()

app.get('/', (req, res)=> {
    res.send("Hello to Backend World !")
})
// app.listen(3000)

app.get('/login', (req,res)=> {
    res.send('<h1> Login </h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Welcome to Youtube</h2>")
})

const port = 3000
app.listen(process.env.PORT, ()=> {
    console.log(`Server is Running on port ${process.env.PORT}`);  
})
