import mongoose from "mongoose"

const userSchema=new mongoose.Schema(
    {

        firstName:{
                    type: String, 
                    required: true,
                    unique: true
                    },
        secondName:{
                    type: String, 
                    required: true, 
                    unique: true
                   },

        role: {
                type: String, 
                default: 'user' 
        },
        email:{
            type:String,
            unique:true,
            required:true
        },
        password: { 
                    type: String, 
                    required: true
                 }
    },{
        timestamps:true
    }
)
const User= mongoose.model('User', userSchema);
export default User