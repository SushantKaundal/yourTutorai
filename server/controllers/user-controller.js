const User = require('../db/users'); 
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const CreateUser = async (req, res) => {
    const { username, email, password, confirmPassword } = req.body;

    try {
        const createdUser = await User.create({
            username,
            email,
            password,
            confirmPassword
        });
        return res.status(201).json({
            message: "User created successfully",
            user: {
                _id: createdUser._id,
                username: createdUser.username,
                email: createdUser.email
            }
        });

    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const LoginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );


        return res.status(200).json({ 
            message: "Login successful",
            user: { 
                id: user._id,
                username: user.username,
                email: user.email,
                token:token
            }
        });

    } catch (error) {
        console.error("Error logging in:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = { CreateUser,LoginUser};
