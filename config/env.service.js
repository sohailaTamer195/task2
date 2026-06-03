import dotenv from 'dotenv'
import path from 'path'

dotenv.config({path: path.resolve('./config/.env')})
console.log(process.env.PORT,"from env file")

const port = process.env.PORT 
const databaseUrl = process.env.DATABASE_URL
const jwtKey = process.env.JWT_KEY
const salt = process.env.SALT
const mood= process.env.MOOD
export const env = {

port,
databaseUrl,
jwtKey,
salt,
mood

}