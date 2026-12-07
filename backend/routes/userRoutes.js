const express = require("express")
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getUserbyId, updateuserbyid } = require("../controller/userController");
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
module.exports = router;