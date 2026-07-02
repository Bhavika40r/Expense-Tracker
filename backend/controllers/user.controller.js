import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = "secretkey";

export const signupfunction = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "user already exists" });
    }
    const hashedpasword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedpasword,
    });
    await user.save();
    return res.status(201).json({
      message: "user created succesfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
      error,
    });
  }
};

export const loginfunction = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "user not found" });
    }
    const comparepassword = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!comparepassword) {
      return res.status(400).json({ message: "invalid password" });
    }
    const token = jwt.sign({ id: existingUser._id }, JWT_SECRET, {
      expiresIn: "1d",
    });
    res.status(200).json({
      message: "login successful",
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
      error,
    });
  }
};

