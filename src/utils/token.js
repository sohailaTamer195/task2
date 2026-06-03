import jwt from 'jsonwebtoken';
import { env } from '../../config/env.service.js';



export const generateToken = async (data) => {
let token = jwt.sign(data, env.jwtKey);
console.log(token,"from generate token service");
return token;

}