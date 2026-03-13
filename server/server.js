const express=require("express")
const mongoose=require("mongoose")
const dotenv=require("dotenv")
const cors=require("cors")

require("dotenv").config()

const app=express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))


app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/menu", require("./routes/menuRoutes"))
app.use("/api/bill", require("./routes/billRoutes"))
app.use("/api/users", require("./routes/userRoutes"))


const port=process.env.port || 5000

app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})