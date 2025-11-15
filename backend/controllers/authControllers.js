const Users = require("../models/authModule");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { userName, password, email } = req.body;
    if (!userName || !password || !email) {
      return res
        .status(303)
        .json({ success: true, message: "all fields are required" });
    }
    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res
        .status(303)
        .json({ success: true, message: "user already exist" });
    }
    const hasedPassword = await bcrypt.hashSync(password, 10);
    const NewUser = new Users({
      userName,
      password: hasedPassword,
      email,
    });
    await NewUser.save();
    res.status(200).json({
      success: true,
      message: "user register succesfully",
      Users: NewUser,
    });
  } catch (err) {
    console.log("error in register in authController", err);
    return res
      .status(500)
      .json({ success: true, message: "inetrnal server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { userName, password, email } = req.body;
    const findUser = await Users.findOne({ email });
    if (!findUser) {
      return res
        .status(404)
        .json({ success: false, message: "user not found please register" });
    }
    const comparePassword = await bcrypt.compare(password, findUser.password);
    if (!comparePassword) {
      return res
        .status(303)
        .json({ success: false, message: "invailid password" });
    }
    const token = await jwt.sign(
      { userID: findUser._id },
      process.env.Secreatekey,
      { expiresIn: "3d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 3 * 24 * 3600 * 1000,
    });
    res.status(200).json({
      success: true,
      message: "succefully login",
      User: findUser,
      token,
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "inetrnal server error" });
  }
};

exports.logOut = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({
      success: true,
      message: "succefully logout",
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "inetrnal server error" });
  }
};
