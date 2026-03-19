const User = require("../models/User");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// 1- sign => Login Authentication
// 2- verify => Access -> end Protect

const { registerSchema, loginSchema } = require("./validation/authValidation");

const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        msg: error.details.map((err) => err.message),
      });
    }

    // Get Data From Value
    const { username, email, password } = value;
    // User Found Or No
    const existUser = await User.findOne({ email });
    if (existUser) return res.status(400).json({ msg: "User Already Exist" });

    if (!req.file)
      return res.status(400).json({ msg: "Profile Image Required" });
    // Hash Password
    const hashPassword = await bcrypt.hash(password, 10);
    // Insert Into DB
    const newUser = await User.create({
      username,
      email,
      password: hashPassword,
      profileImage: req.file.path,
    });
    // Response
    res.status(201).json({
      msg: "Done Create Account",
    });
  } catch (error) {
    next(error);
  }
};
const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        msg: error.details.map((err) => err.message),
      });
    }

    // Get Data From Value
    const { email, password } = value;
    // Check User Found Or No
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ msg: "Please Create Account First" });
    // Compare Password & Hashing Password
    const matchPassword = await bcrypt.compare(password, user.password);
    if (!matchPassword)
      return res.status(400).json({ msg: "Invalid Password" });
    // Generate Token
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SK,
      {
        expiresIn: "1d",
      },
    );
    // Response
    res.status(200).json({
      msg: "Login Success",
      token,
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res) => {
  try {
    res.status(200).json({
      msg: "Logout Success",
    });
  } catch (error) {
    res.status(500).json({
      msg: "Server Error",
    });
  }
};

module.exports = {
  register,
  login,
  logout,
};
