const jwt = require("jsonwebtoken");
const Users = require("../models/authModule");

exports.verificationToken = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(303)
        .json({ success: false, message: "unaoutharized ,please login" });
    }
    const decoded = await jwt.decode(token, process.env.Secreatekey);
    const user = await Users.findById(decoded.userID);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "user not found" });
    }
    req.userID = user._id;
    next();
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "inetrnal server error" });
  }
};
