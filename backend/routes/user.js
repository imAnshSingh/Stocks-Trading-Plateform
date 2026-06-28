const express = require("express");
const { userSignUp, userLogin, getUser } = require("../controller/userController");
const router = express.Router();

router.post("/signup", userSignUp)
router.post("/login", userLogin)
router.post("/", getUser)


module.exports = router;
