const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const userRoutes = require("./routes/userRoutes");
const app = express()
app.use(cors())
app.use(express.json())
dotenv.config()
connectDB()
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})
app.use("/api/user", userRoutes);
app.listen(5000, () =>
    console.log("Server is running in 5000")
)