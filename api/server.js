// server.js
require("dotenv").config()
const express  = require("express")
const mongoose = require("mongoose")
const app      = express()

app.use(express.json())
app.use("/api/users",       require("./routes/users"))
app.use("/api/courses",     require("./routes/courses"))
app.use("/api/enrollments", require("./routes/enrollments"))
app.use("/api/reviews",     require("./routes/reviews"))

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("connected to mongodb")
  app.listen(process.env.PORT, () => console.log("server on port " + process.env.PORT))
})
