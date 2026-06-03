import userModel from '../../database/models/User.model.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { env } from '../../../config/env.service.js'
import { ApiError,BadRequestException,NotFoundException,UnauthorizedException,ForbiddenException  } from '../../utils/ApiError.js'
import { generateHash,compareHash } from '../../utils/generateHash.js'
import{generateToken} from '../../utils/token.js'


export const register = async ({ fullName, email, password }) => {
    if (password.length < 8) throw  BadRequestException({"message": "Password must be at least 8 characters"})
    const existing = await userModel.findOne({ email })
    if (existing) throw  BadRequestException({"message": "Email already in use"})
    const hashedPassword = await generateHash(password)
    const user = await userModel.create({ fullName, email, password: hashedPassword })
    const token = await generateToken({ id: user._id, email: user.email })
    return token
}

export const login = async ({ email, password }) => {
    const userData = await userModel.findOne({ email })
    if (!userData) throw  UnauthorizedException({"message": "Invalid credentials"})
    const isMatchedPassword = await compareHash(password, userData.password)
    if (!isMatchedPassword) throw  UnauthorizedException({"message": "Invalid credentials"})
    const token = await generateToken({ id: userData._id, email: userData.email })
    return { message: "Login Success", token }
}