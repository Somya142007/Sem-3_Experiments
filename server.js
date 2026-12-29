
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/Student");

const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
}));

// Health Check
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// Get all students
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add a student
app.post("/api/students", async (req, res) => {
    try {
        const { rollNo, name, age, branch } = req.body;

        const student = new Student({
            rollNo,
            name,
            age,
            branch
        });

        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student added",
            student: savedStudent
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a student
app.delete("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.log("MongoDB connection error:", error.message);
    });
