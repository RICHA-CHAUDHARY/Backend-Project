const express = require("express");
const {
  createUser,
  loginUser,
  getUsers,
} = require("../controllers/userController");
const auth = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

router.post("/register", createUser);
router.post("/login", loginUser);
router.get("/", auth, authorize("admin"), getUsers);

module.exports = router;