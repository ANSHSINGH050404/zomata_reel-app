const express=require("express")
const authController=require("../controllers/auth.controller")

const router=express.Router()


//User auth Route
router.post("/user/register",authController.registerUser)
router.post("/user/login",authController.loginUser)
router.get("/user/logout",authController.logoutUser)

//Food Partner Route


router.post("/foodpartner/register",authController.foodPartnerRegisterUser)
router.post("/foodpartner/login",authController.foodPartnerLoginUser)
router.post("/foodpartner/logout",authController.foodPartnerLogoutUser)


module.exports=router