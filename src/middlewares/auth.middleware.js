import jwt from "jsonwebtoken"

import { UnauthorizedException } from '../utils/ApiError.js'
import { env } from "../../config/env.service.js"

export const auth = async (req, res, next) => {
    try {
        let { authorization } = req.headers
        if (!authorization) return next( UnauthorizedException())
        const decoded = jwt.verify(authorization, env.jwtKey)
        req.user = decoded
        next()
    } catch {
        next( UnauthorizedException())
    }
}