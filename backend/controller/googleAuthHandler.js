const { OAuth2Client } = require("google-auth-library");
const jwt = require("jsonwebtoken");
const User = require("../models/users");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const googleAuthHandler = async (req, res) => {
  try {
    const { token } = req.body;

    // Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture } = payload;

    // Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email, name, picture });
    }

    // Create JWT
    const myToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "jwtSecret",
      { expiresIn: "1h" }
    );

    res.json({ token: myToken, user });
  } catch (error) {
    console.error("Google Auth Error:", error);
    res.status(400).json({ error: "Invalid Google token" });
  }
};

module.exports = { googleAuthHandler };
