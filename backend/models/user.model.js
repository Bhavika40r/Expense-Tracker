import mongoose from "mongoose";    

const userSchema = new mongoose.Schema({

name :{
    type:String,
    required:[true, "your name is required"]
    
},
email :{
    type : String,
    required: [true, "your email is required"],
    unique : true
},

password: {
    type : String,
    required: [true, "your password is required"]
}


}, { timestamps: true })

export const User= mongoose.model("User", userSchema);
 