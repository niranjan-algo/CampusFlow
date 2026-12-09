const s3 = require("../config/s3")
const user = require("../models/user")
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const getUserbyId = async(req, res, next) => {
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

const uploadProfilePhoto = async(req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const fileExtension = req.file.mimetype.split("/")[1];
        const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);
        const updatedUser = await user.findByIdAndUpdate(
            req.user.id, {
                profilePhotoKey: fileName
            }, {
                new: true
            }
        );
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            imageKey: fileName
        });

    } catch (error) {
        console.error("Profile photo upload error:", error);

        next(error)
    }
};

const getProfilePhoto = async(req, res, next) => {
    try {
        const user = await user.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (!user.profilePhotoKey) {
            return res.status(404).json({
                success: false,
                message: "Profile photo not found."
            });
        }

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: user.profilePhotoKey
        });

        const imageUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600
        });

        return res.status(200).json({
            success: true,
            message: "Profile photo retrieved successfully",
            imageUrl
        });

    } catch (error) {
        console.error("Profile photo retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve profile photo"
        });
    }
};

module.exports = { getUserbyId, updateuserbyid, uploadProfilePhoto, getProfilePhoto }