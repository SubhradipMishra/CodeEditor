import mongoose, { model, Schema } from "mongoose"; 

const userSchema = new Schema({
    fullname:{

        type:"String",
        required:true ,
        lowercase:true ,
    },
    email:{
        type:String,
        required:true , 
        lowercase:true,
        unique:true,
    },
    role:{
        type:String,
        default:"user",
    },
    password:{
        type:String,
        required:true,
    }
},{timestamps:true}) ; 


const UserModel = model("User",userSchema) ; 


export default UserModel ; 