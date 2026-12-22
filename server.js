const express = require('express');
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('Hello World!')
  console.log("Accessed from web!")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})