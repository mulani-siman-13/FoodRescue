
import express from "express";
import bcrypt from "bcrypt";
import pool from "./db.js";

const router = express.Router();

// USER REGISTRATION
router.post("/register", async (req, res) => {
    try {
        const { full_name, email, phone, password, role } = req.body;

        // Check required fields
        if (!full_name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        // Allow only these roles
        if (!["donor", "ngo", "volunteer"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role."
            });
        }

        // Check if email already exists
        const existingUser = await pool.query(
            "SELECT user_id FROM users WHERE email = $1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        // Securely hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save user in PostgreSQL
        const result = await pool.query(
            `INSERT INTO users
            (full_name, email, phone, password_hash, role)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING user_id, full_name, email, role`,
            [full_name, email, phone || null, hashedPassword, role]
        );

        res.status(201).json({
            success: true,
            message: "Registration successful!",
            user: result.rows[0]
        });

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed."
        });
    }
});

export default router;
