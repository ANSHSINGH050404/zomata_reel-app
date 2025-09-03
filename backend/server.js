const app=require("./src/app")
const port=process.env.PORT
const connectDB = require("./src/db/db");



connectDB()

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})