const User = require('../db/users');

const validateCreateUser = async (req, res, next) => {
    const { username, email, password, confirmPassword } = req.body;

    if (!username) {
        return res.status(400).json({ message: "username required" });
    }
    if ( !email ) {
        return res.status(400).json({ message: "email required" });
    }
    if ( !password ) {
        return res.status(400).json({ message: "password required" });
    }
    if ( !confirmPassword ) {
        return res.status(400).json({ message: "confirmPassword required" });
    }
    if (password !== confirmPassword) {
        return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
    }

    next();
};

const validateLoginUser = async(req,res,next)=>{
 const {email,password} = req.body

    if (!email) {
        return res.status(400).json({ message: "email required" });
    }

    if (!password) {
        return res.status(400).json({ message: "password required" });
    }
    next();
}

module.exports = {validateCreateUser,validateLoginUser};
