const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const jobController = require("../controllers/jobController");

const router = express.Router();

router.post("/new",authMiddleware.validateAuth,jobController.AddJob);

module.exports = router;