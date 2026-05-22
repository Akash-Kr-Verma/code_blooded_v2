const { Router } = require("express");
const { getMe, login, signup, verify, privySync, refresh } = require("../controllers/authController.js");
const { authMiddleware } = require("../middleware/authMiddleware.js");

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/verify", verify);
router.post("/privy-sync", privySync);
router.post("/refresh", refresh);
router.get("/me", authMiddleware, getMe);

module.exports = router;