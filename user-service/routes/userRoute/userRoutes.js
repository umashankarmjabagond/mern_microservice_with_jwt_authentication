const express = require("express");
const { getUserProfile } = require("../../controllers/userProfile/userProfile");
const { getJobsForUser } = require("../../controllers/jobs/userJobs");

const router = express.Router();
console.log("📦 routes/userRoute.js loaded");

router.get("/getUserProfile", getUserProfile);
router.get("/getUserJobs", getJobsForUser);

module.exports = router;
