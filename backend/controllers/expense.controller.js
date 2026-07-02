import {Expense} from "../models/expense.model.js";
export const addExpense = async(req,res) =>{
    try{
        const{amount,category,date} = req.body;
        const userid= req.user._id;
        const expense = new Expense({
            amount,
            category,
            date,
            user: userid,
        });
await expense.save();
res.status(201).json({
    message : "expense added successfully",
    expense
})
}
catch(error){
    console.log(error);
    res.status(500).json({
        message : "server error",
        error
    })
}
};
//----------------------------------------------------------------------    
export const getExpenses = async(req,res) =>{
    try{
        const expenses = await Expense.find({
            user: req.user._id,
        }).sort({ date: -1 });
        res.status(200).json({
            message : "expenses fetched successfully",
            expenses
        })
    }
    catch(error){
        console.log(error);
        res.status(500).json({
            message : "server error",
            error
        })
    }};
  //----------------------------------------------------------------------
export const deleteExpense = async(req,res) =>{
    try{
        const {id}= req.params;
        const expense = await Expense.findById(id);
        if (!expense) {
            return res.status(404).json({ message: "Expense not found" });
          }
      
    // 🟢 check ownership
    if (expense.user.toString() !== req.user._id) {
        return res.status(403).json({ message: "Not authorized" });
      }
  
      // 🟢 delete
      await Expense.findByIdAndDelete(id);
  
      res.status(200).json({ message: "Expense deleted" });
  
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Error deleting expense" });
    }
  
    };