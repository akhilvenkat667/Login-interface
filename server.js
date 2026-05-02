const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

let otpStore = {};
let users = [];

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000);
}

/* Send OTP */
app.post("/send-otp", (req, res) => {
    const { mobile } = req.body;

    const otp = generateOTP();
    otpStore[mobile] = otp;

    console.log("Generated OTP:", otp);

    res.json({ message: "OTP Sent", otp: otp });
});

/* Verify OTP */
app.post("/verify-otp", (req, res) => {
    const { mobile, otp } = req.body;

    if (otpStore[mobile] == otp) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

/* Register */
app.post("/register", (req, res) => {
    const { username, userid, password } = req.body;

    const userExists = users.find(u => u.username === username);

    if (userExists) {
        return res.json({ success: false, message: "Username already used" });
    }

    users.push({ username, userid, password });

    res.json({ success: true, message: "Account Created" });
});

/* Login */
app.post("/login", (req, res) => {

    const { username, userid, password } = req.body;

    const user = users.find(
        u => u.username === username &&
            u.userid === userid &&
            u.password === password
    );

    if (user) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});