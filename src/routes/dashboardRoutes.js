const express = require("express");
const { getSummary } = require("../controllers/dashboardController");
const auth = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");
const {
  categoryTotals,
  recentRecords,
} = require("../controllers/dashboardController");

const router = express.Router();

router.get("/", auth, authorize("admin", "analyst"), getSummary);
router.get("/categories", auth, authorize("admin", "analyst"), categoryTotals);
router.get("/recent", auth, authorize("admin", "analyst"), recentRecords);
module.exports = router;