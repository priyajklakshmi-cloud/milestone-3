
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task Management System REST API is running!"
    });
});

// Task Routes
app.use("/api/tasks", taskRoutes);

// 404 - Route Not Found
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("-----------------------------------");
            console.log("Task Management API Started");
            console.log(`Server URL: http://localhost:${PORT}`);
            console.log(`Tasks API: http://localhost:${PORT}/api/tasks`);
            console.log("-----------------------------------");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
