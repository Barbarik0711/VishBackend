const express = require('express')
// const 
// import express from express;
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req,res) =>{
    res.send("vishalchavan")
})

app.get('/login',(req,res)=>{
    res.send('<h1>This is H1 tag</h1>')
    res.send('<h2> Login at vishals server</h2>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h3>Vish Code</h3>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
