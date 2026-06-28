const User = require("../model/UserModel");
const bcrypt = require("bcrypt");
const { createSecretToken } = require("../util/SecretToken");
const jwt = require("jsonwebtoken")
require("dotenv").config();

//for SignUp

const userSignUp = async (req, res) => {
  try {
    const { email, password, username, createdAt } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password must be required!" });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ error: "This email already exists!" });
    }

    const hashPwd = await bcrypt.hash(password, 12);
    const newUser = await User.create({
      email,
      password: hashPwd,
      username,
      createdAt,
    });
    const token = createSecretToken(newUser._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });
    return res.status(201).json({
      message: "User signed in successfully",
      success: true,
      token,
      user: newUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// for login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password must be required!" });
    }

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Incorrect password or email" });
    }

    let auth = await bcrypt.compare(password, user.password);
    if (!auth) {
      return res.status(400).json({ message: "Incorrect password or email" });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });

    return res.status(201).json({
      message: "User logged in successfully",
      success: true,
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

const getUser = async (req, res) => {
  const token = req.cookies.token
  if (!token) {
    return res.json({ status: false })
  }
  jwt.verify(token, process.env.SECRET_KEY, async (err, data) => {
    if (err) {
     return res.json({ status: false })
    } else {
      const user = await User.findById(data.id)
      if (user) return res.json({ status: true, user: user.username })
      else return res.json({ status: false })
    }
  })
};

module.exports = { userSignUp, userLogin, getUser };
