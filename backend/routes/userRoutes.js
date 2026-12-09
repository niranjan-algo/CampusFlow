const express = require("express")
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getUserbyId, updateuserbyid, uploadProfilePhoto, getProfilePhoto } = require("../controller/userController");
const upload = require("../middleware/uploadmiddleware");
router.get("/getUserbyId",
    authmiddleware,
    authorizedrole("admin"),
    getUserbyId
)

router.get("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserbyid
)

router.post("/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
)

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;