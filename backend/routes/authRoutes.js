import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/signup", async (req, res, next) => {
    try {
        const { firstName, lastName, email, contact, password } = req.body;

        // Validate input
        if (!firstName || !lastName || !email || !contact || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check duplicate email
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // Create user
        const newUser = await User.create({ firstName, lastName, email, contact, password });
        console.log("Inserted User in DB:", newUser); // terminal confirmation

        res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (err) {
        next(err);
    }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.password !== password)
            return res.status(400).json({ message: "Invalid credentials" });

        res.status(200).json({ message: "Login successful", user });
    } catch (err) {
        next(err);
    }
});

// for session-based auth
router.post("/logout", (req, res) => {
    req.session.destroy();
    res.status(200).json({ message: "Logged out successfully" });
});


// GET /api/auth/users → return all users
router.get("/users", async (req, res, next) => {
    try {
        const users = await User.find(); // get all users from MongoDB
        res.status(200).json(users);
    } catch (err) {
        next(err);
    }
});


// PUT /api/auth/profile/:id → update user profile
// PUT /api/auth/profile/:id
router.put("/profile/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email, contact } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { firstName, lastName, email, contact },
            { new: true }
        );

        if (!updatedUser) return res.status(404).json({ message: "User not found" });

        res.status(200).json({ message: "Profile updated successfully", user: updatedUser });
    } catch (err) {
        next(err);
    }
});


// PUT /api/auth/reset-password
router.put("/reset-password", async (req, res, next) => {
    try {
        const { email, password, confirmPassword } = req.body;

        if (!email || !password || !confirmPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        user.password = password; // ideally hash the password before saving
        await user.save();

        res.status(200).json({ message: "Password updated successfully" });
    } catch (err) {
        next(err);
    }
});




export default router;
