const express = require("express");
const redis = require("redis");
const cors = require("cors");
const app = express();

// Allow frontend to access backend
app.use(cors());

// Connect to Redis (stores temporary emails)
const redisClient = redis.createClient();
redisClient.on("error", (err) => console.log("Redis Error:", err));

// Generate a random email
app.get("/generate-email", (req, res) => {
    const randomEmail = `${Math.random().toString(36).substring(2)}@tempmail.yourdomain.com`;
    redisClient.set(randomEmail, JSON.stringify([])); // Initialize empty inbox
    res.json({ email: randomEmail });
});

// Check inbox
app.get("/inbox/:email", (req, res) => {
    redisClient.get(req.params.email, (err, data) => {
        res.json(JSON.parse(data || "[]"));
    });
});

app.listen(3001, () => console.log("Backend running on http://localhost:3001"));
