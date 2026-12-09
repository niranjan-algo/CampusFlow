const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: [3, "No of charaters must be greater than 3"],
        required: true,
        trim: true
    },
    email: {
        type: String,
        lowercase: true,
        trim: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password should be at least 8 characters"],
    },
    rollNumber: {
        type: String,
        required: true,
        minlength: [7, "Roll number should be at least 7 characters"]
    },
    role: {
        type: String,
        default: "user",
    },
    profilePhotoKey: {
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema);