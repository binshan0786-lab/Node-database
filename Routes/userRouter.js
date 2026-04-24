const express = require("express")
const { CreateUser, getuser, getUserID, deleteUser, updateUser, Login, uploadProfilePhoto } = require("../Controllers/UserController")
const { varification } = require("../MiddleWare/authVarification")
const upload = require("../MongoDB/multer")

const router = express.Router()

router.post('/Register', CreateUser)
router.get('/getuser', varification, getuser)
// router.route("/getUserId/:id").get(getUserByID)
router.get('/getuser/:id', getUserID)
router.delete('/deleteUser/:id', deleteUser)
router.put('/updateUserr/:id', updateUser)
router.post('/Login', Login)
router.put("/uploadProfilePhoto/:id", varification, upload.single("ProfilePhoto"), uploadProfilePhoto)



module.exports = router     