import cors from "cors"
import express from "express"
import dotenv from "dotenv"
import ConnectDb from "./Database/DB.js" 
import LoginRouter from "./Router/LoginRouter.js"
dotenv.config()
const app = express()

const PORT = process.env.PORT || 5000

ConnectDb()
app.use(cors())
app.use(express.json())


app.get('/', (req, res) => {
    res.send("Server ia working Fine")
})

app.use("/api", LoginRouter)

app.listen( 5000 , () => {
    console.log(`sever is running in the Port${PORT}`)
})