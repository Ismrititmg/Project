import express from "express"
import dotenv from "dotenv"
import studentRouter from "./routes/student_route.js"
import departmentRouter from "./routes/department_route.js"
dotenv.config()
let app = express()
app.use(express.json())
app.use("/student", studentRouter)
app.use("/department", departmentRouter)

const port = process.env.PORT || 7777
app.get("/", (req, res) => {
  res.json({ message: "server initial routes called successfully" });
})
app.listen(port, () => {
  console.log("server started at " + port)
})