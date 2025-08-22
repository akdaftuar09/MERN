// const express = require('express');
// const app = express();

// app.get("/", (req, res)=> {
//     res.status(200).send("Welcome to MERN Stack")
// });
// const PORT = 5000;
// app.listen(PORT, ()=> {
//     console.log(`Server is Running at Port : ${PORT}`);
    
// })

// const express = require('express');
// const app = express();

// app.use((req, res, next) => {
//     console.log('Middleware Works !')
//     next();
// });

// app.use((req, res, next) => {
//     console.log('Middleware 2 Works !')
//     next();
// });
// app.get('/', (req, res) => {
//     res.send("Hello World !")
// })
// app.get('/profile', (req, res)=> {
//     res.send("Hello from Profile")
// })
// app.get('/profile/:username', (req, res)=> {
//     res.send(`Hello from ${req.params.username}`)
// })
// app.listen(3000)

const express = require('express')
const app = express()

app.use((req, res, next)=> {
    console.log("Middleware Working")
   next();
});

app.get('/', (req, res) => {
    res.send("Hello World !")
})
app.get('/profile', (req, res) => {
    res.send("Hello From Profile")
})
app.get('/profile/:username', (req, res)=> {
    res.send(`Hello from ${req.params.username}`)
})
app.listen(3000)