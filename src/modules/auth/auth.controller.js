import { Router } from "express"
 import asyncHandler from "../../utils/asyncHandler.js"
 import SuccessResponse from "../../utils/response.js"
import { register, login } from "./auth.service.js"

const router = Router()

router.post('/register', asyncHandler(async (req, res) => {
    const token = await register(req.body)
   SuccessResponse({ res, status: 201, data: token, message: "Registered successfully" })
}))

router.post('/login',asyncHandler(async (req, res) => {
    const data = await login(req.body)
    SuccessResponse({ res, status: 200, data: data, message: data.message })
}))

export default router