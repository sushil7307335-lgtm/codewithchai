require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res)=>{
    res.send("Hye are you welcome in twitter")

})
app.get('/login', (req, res)=> {
    res.send('<h1>Hey show please login in my page </h1>')
})
app.get('/youtube', (req, res)=>{
    res.send('please like and comments')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
