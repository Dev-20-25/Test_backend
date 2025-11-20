import dotenv from "dotenv"
import mongoose from "mongoose"
dotenv.config()

const ConnectDb = () => {
    try {
        const Connection = mongoose.connect(process.env.MONGODB_URL)
        return Connection
    } catch (error) {
        console.log("DB not connected" , error)
    }
}

export default ConnectDb