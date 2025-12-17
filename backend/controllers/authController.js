import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req, res, next) => {
    try {
        console.log("➡️ Incoming Signup Data:", req.body);

        const { firstName, lastName, email, contact, password } = req.body;

        if (!firstName || !lastName || !email || !contact || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            firstName,
            lastName,
            email,
            contact,
            password: hashedPassword,
        });

        console.log("✔ User Created:", user);

        res.status(201).json({
            message: "User registered successfully",
            userId: user._id
        });

    } catch (error) {
        console.error("🔥 SIGNUP ERROR:", error); // LOG ACTUAL ERROR
        next(error); // send error to global handler
    }
};
