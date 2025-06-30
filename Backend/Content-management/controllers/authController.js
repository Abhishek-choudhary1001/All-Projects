const User = require('../models/User');
const { hashPassword, checkPassword } = require("../utils/bcrypt"); 
const { createToken } = require("../utils/jwt"); 

exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email: email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await hashPassword(password);
        const newUser = await User.create({ 
            name, 
            email, 
            password: hashedPassword,
            role: role || "subscriber"
        });
        const token = await createToken(newUser); // Pass entire user object
        return res.status(201).json({ message: "User created successfully", token });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({ message: "User doesn't exist" });
        }

        const isPasswordSame = await checkPassword(password, user.password);
        if (!isPasswordSame) {
            return res.status(400).json({ message: "Invalid password" });
        }
        
        const token = await createToken(user);
        return res.status(200).json({ 
            message: "User logged in successfully", 
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};