const jwt = require("jsonwebtoken");
const UserService = require("../../models/userProfileSchema");

const SECRET_KEY =
  "signINSecretKeyForJWTsignINSecretKeyForJWTsignINSecretKeyForJWTsignINSecretKeyForJWT";

const getUserProfile = async (req, res) => {
  const authHeader = req.headers.authorization;
  console.log("authHeader", authHeader);

  if (!authHeader) {
    return res.status(401).json({ message: "Token missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);

    const user = await UserService.findOne({ email: decoded.email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Profile fetched", user });
  } catch (err) {
    console.log("error", err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = { getUserProfile };
