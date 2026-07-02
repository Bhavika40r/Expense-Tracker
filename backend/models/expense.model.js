import mongoose from "mongoose";    

const expenseSchema = new mongoose.Schema({
    amount :{
        type : Number,
        required : [true, "amount is required"]
    },
    category :{
        type :String,
        required : [true, "category is required"]
    },
    date :{
        type :Date,
        required : [true, "date is required"]
    },
    user :{
    type :mongoose.Schema.Types.ObjectId,
    ref :"User",
    required : [true, "user is required"]
    }

}, { timestamps: true })

export const Expense = mongoose.model("Expense", expenseSchema);