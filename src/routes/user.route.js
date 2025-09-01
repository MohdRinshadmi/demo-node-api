import express from "express";
import { dashboard, editProfile, loginUser, registerUser } from "../controllers/user.controller.js";
import authVerify from "../middleware/authVerify.js";

const router = express.Router();


router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/dashboard', authVerify, dashboard)
router.post('/edit-profile', authVerify, editProfile)


export default router;