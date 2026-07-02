import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { addExpense, getExpenses ,deleteExpense} from "../controllers/expense.controller.js";

const router = express.Router();

router.post("/addexpense", protect, addExpense);
router.get("/getexpenses", protect, getExpenses);
router.delete("/expense/:id", protect, deleteExpense);
export default router;
