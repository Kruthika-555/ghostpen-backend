const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const multer = require("multer");
const Tesseract = require("tesseract.js");
const path = require('path');

const app = express();
const port = 3000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Serve frontend files from 'frontend' folder
app.use(express.static(path.join(__dirname, 'frontend')));

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

// ---------- IMAGE UPLOAD CONFIG ----------
const upload = multer({ dest: "uploads/" });

// ---------- MySQL Connection ----------
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123',
    database: 'ghostpen'
});

db.connect(err => {
    if (err) console.error('Database connection failed:', err);
    else console.log('Connected to MySQL database!');
});

// ---------- Test route ----------
app.get('/api', (req, res) => {
    res.send('GhostPen Backend is working!');
});

// ---------- Register User ----------
app.post('/register', (req, res) => {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password)
        return res.status(400).json({ message: "Name, email, and password required" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const query = "INSERT INTO users (name, email, phone, password, otp) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [name, email, phone || null, password, otp], (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY")
                return res.status(400).json({ message: "This email is already registered" });
            return res.status(500).json({ message: "Error registering user", error: err });
        }

        // Send OTP in response (frontend will show it)
        res.json({ message: "User registered successfully", otp });
    });
});

// ---------- Verify OTP ----------
app.post('/verify-otp', (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

    const query = "SELECT * FROM users WHERE email = ? AND otp = ?";
    db.query(query, [email, otp], (err, results) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });
        if (results.length === 0) return res.status(400).json({ message: "Invalid OTP or email" });

        res.json({ message: "OTP verified successfully" });
    });
});

// ---------- OCR API ----------
app.post("/extract-text", upload.single("image"), async (req, res) => {
    if (!req.file) return res.status(400).json({ text: "" });

    try {
        const result = await Tesseract.recognize(req.file.path, "eng");
        res.json({ text: result.data.text });
    } catch (err) {
        res.status(500).json({ text: "Error extracting text" });
    }
});

// ---------- Start Server ----------
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Frontend register page: http://localhost:${port}/register.html`);
});
