const User = require("../models/user")

const registerUser = async(req, res) => {
    try {
        const { name, email, password, rollNumber } = req.body
        if (!name || !email || !password || !rollNumber) {
            return res.status(400).json({
                success: false,
                message: "All Fields are required"
            })
        }
        const existinguser = await User.findOne({ email })
        console.log(existinguser)
        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Email already exist"
            })
        }
        const data = new User({
            name,
            email,
            password,
            rollNumber
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration Failed",
            data: error
        })

    }
}
const loginUser = async(req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "no user id found"
            })
        }
        if (user.password !== password) {
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            })
        }

        res.status(200).json({
            success: true,
            message: "login success",
            user: {
                id: user._id,
                name: user.name,
                password: user.password,
                email: user.email,
                rollNumber: user.rollNumber
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error
        })
    }
}


module.exports = { registerUser, loginUser };