const bcrypt = require("bcrypt")
const User = require("../models/user")

const registerUser = async(req, res) => {
    try {
        const { name, email, password, rollNumber } = req.body || {}
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            typeof rollNumber !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password ||
            !rollNumber.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const existinguser = await User.findOne({ email: normalizedEmail })
        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            })
        }

        const hashedpassword = await bcrypt.hash(password, 10)
        const data = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedpassword,
            rollNumber: rollNumber.trim()
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                rollNumber: data.rollNumber
            }
        })

    } catch (error) {
        console.error("Registration failed:", error)
        res.status(500).json({
            success: false,
            message: "Registration failed"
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

        const validpassword = await bcrypt.compare(password, user.password)

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "password is wrong",
            })
        }

        res.status(200).json({
            success: true,
            message: "login success",
            user: {
                id: user._id,
                name: user.name,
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

const getUser = async(req, res) => {
    try {
        const users = await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}



module.exports = { registerUser, loginUser, getUser };