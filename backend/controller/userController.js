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

const updateuserbyid = async(req, res, next) => {
    try {
        const { id, name, email, rollNumber } = req.body;
        const update = {}
        if (id === undefined) {
            return res.status(400).json({
                success: false,
                message: "user id is need to update"
            })
        }
        if (name !== undefined) update.newname = name;
        if (email !== undefined) update.newemail = email;
        if (rollNumber !== undefined) update.newrollNumber = rollNumber;
        if (Object.keys(update).length == 0) {
            return res.status(400)({
                message: "No valids fields provided for update " || "no new data provided for the update"
            })
        }
        console.log(update)
        const updateuser = await user.findByIdAndUpdate(
            req.user.id,
            update, {
                new: true,
                runValidators: true
            }.select("-password")
        )
        if (!updateuser) {
            return res.status(400).json({
                success: true,
                message: "no user id is found"
            })
        }
        res.status(200).json({
            success: true,
            message: "update is successful"
        })
    } catch (error) {
        next(error)
    }
}

module.exports = { getUserbyId, updateuserbyid }