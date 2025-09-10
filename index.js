require('dotenv').config();
const express = require('express')
const app = express()
const port = 3000
const jsonData={
    name:"John",
    age:30,
    city:"New York"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login',(req,res)=>{
    res.send('Login Page')
})
app.get('/register',(req,res)=>{
    res.send('Register Page')
})
app.get('/data',(req,res)=>{
    res.json(jsonData)
})
app.listen(process.env.PORT,()=>{
    console.log(`Backend is running on port ${port}`)
})
