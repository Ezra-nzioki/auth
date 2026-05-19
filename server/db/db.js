import mongoose from "mongoose"
const mongoUri=process.env.MONGO_URL

const dbConnect=async () => {
    try{
        if(!mongoUri){
            throw new Error('uri not founnd')
        }
        await mongoose.connect(mongoUri)
    
        console.log("db connected champ")
    }catch(e){
        console.log(e.message)
    }
    
}

export default dbConnect