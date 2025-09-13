import express from "express"
import { loginUser, logoutUser, me, signupUser } from "../controllers/userController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
const router = express.Router()


router.post("/signup", signupUser)
router.post("/login", loginUser)
router.post("/logout", logoutUser)
router.get("/me", authMiddleware, me)


export default router;