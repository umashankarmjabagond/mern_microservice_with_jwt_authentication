const express = require("express");
const userRoute = require("./userRoute/userRoutes.js");

const router = express.Router();
console.log("📦 routes/index.js loaded");

router.use("/user", userRoute);

module.exports = router;
