import User from "../model/userModel.js"
import bcrypt from'bcryptjs'

//creating user
export const registerUser=async (req,res) => {
    try{
        const {firstName,secondName,role,email,password}=req.body

        const hashPassword=await bcrypt.hash(password,10)

        const newUser=new User({firstName,secondName,role,email,hashPassword})
        newUser.save()
        
        res.status(201).json({newUser,message:"user created successfully"})
        

    }catch(e){
     res.status(400).json("failed to create",e.message)
    }
}