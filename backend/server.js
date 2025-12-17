import session from "express-session";
import flash from "connect-flash";
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cors from "cors";
import path from "path";
import expressLayouts from "express-ejs-layouts";

dotenv.config();
connectDB();

const app = express();

// ========================
//  VIEW ENGINE SETUP
// ========================
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layout/master");

// ========================
//  MIDDLEWARES
// ========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({
    origin: "http://localhost:5174",
    credentials: true,
}));

// Static folders
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));
app.use("/assets", express.static(path.join(path.resolve(), "views/assets")));

// Session & Flash
app.use(
    session({
        secret: "secret-key",
        resave: false,
        saveUninitialized: true,
    })
);
app.use(flash());

// ========================
//  ROUTES
// ========================
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/admin", adminRoutes);

// Default route
app.get("/", (req, res) => res.send("API running..."));

// ========================
//  GLOBAL ERROR HANDLER ✅
// ========================
app.use((err, req, res, next) => {
    console.error("🔥 GLOBAL ERROR:", err);

    // Safe fallback if status not defined
    const statusCode = err.status || 500;

    // Send a clean, consistent error response
    res.status(statusCode).json({
        message: "Server error",
        error: err.message || "Internal Server Error",
    });
});

// ========================
//  SERVER START
// ========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
