import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userRoutes from "./routes/user.route.js";
import expenseRoutes from "./routes/expense.route.js";

const app = express();

// ✅ CORS (place at top)
const allowedOrigins = [process.env.FRONTEND_ORIGIN].filter(Boolean);
const devOriginRegex = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;

const corsOptions = {
  origin: (origin, cb) => {
    // allow non-browser clients (curl/postman) with no origin header
    if (!origin) return cb(null, true);

    if (allowedOrigins.includes(origin)) return cb(null, true);
    if (devOriginRegex.test(origin)) return cb(null, true);

    // Don't throw (it removes CORS headers and looks like a "CORS error" in browser)
    return cb(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// ✅ JSON middleware
app.use(express.json());

// ✅ Routes
app.use("/api/users", userRoutes);
app.use("/api/expenses", expenseRoutes);

// ✅ Error middleware (ALWAYS at end)
app.use((err, req, res, next) => {
  if (
    err.type === "entity.parse.failed" ||
    (err instanceof SyntaxError && err.status === 400)
  ) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  next(err);
});

// ✅ DB connection
mongoose.connect("mongodb://127.0.0.1:27017/expense-tracker")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ✅ Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});