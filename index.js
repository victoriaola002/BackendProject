require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT || 1200
const mongoose = require("mongoose")
const authRouter = require("./routes/authRouter")
const auth = require("./middleware/authentication")
const studentRouter = require("./routes/studentRouter")
const notfound = require("./utils/notfound")

app.use(express.json())
app.use("/api/v2", authRouter)
app.use("/api/v2/student", auth, studentRouter)
app.get("/", (req, res)=>{
    res.status(200).json({success: true, message: "server is live"})
})

app.get("/test", auth, (req, res)=>{
    res.send("passed authentication")
})

app.use(notfound)
const start = async () => {
    try {
        await mongoose.connect(process.env.dbURI)
        app.listen(PORT,()=>{
            console.log(`server is listening to ${PORT}`);
            
        })
    } catch (error) {
        console.log(error);
        
    }
}
start()