import express from "express"
import {registerUser} from '../controllers/authController.js'


const router=express.Router()

//register users
router.post("/users",registerUser)

export default router