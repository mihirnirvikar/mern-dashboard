const bcrypt = require("bcryptjs");
const User = require("../models/users");

const handleSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // generate salt & hash password
    const salt = await bcrypt.genSalt(10); // random salt generate
    const hashedPassword = await bcrypt.hash(password, salt);

    // save req data to database
    const newUser = new User({ name, email, password: hashedPassword });

    // save user to db
    const result = await newUser.save();
    console.log(result);

    return res.status(201).json({ message: "User registered successfully" });
    
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { handleSignup };
