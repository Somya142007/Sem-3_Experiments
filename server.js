const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Dockerized Student API is running!");
});

app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(3000, "0.0.0.0", () => {
            console.log("Server running on port 3000");
        });
    })
    .catch(error => {
        console.log("Database error:", error.message);
    });