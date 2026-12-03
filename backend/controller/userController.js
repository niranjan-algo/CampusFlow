const user = require("../models/user")

const getUserbyId = async(req, res) => {
    try {
        const users = await user.find().select("-password")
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

module.exports = { getUserbyId }