import dotenv from "dotenv"
import { sendEmail } from "../src/common/middleware/utils/email/send.email.js"
import { resolve } from "node:path"
const NODE_ENV = process.env.NODE_ENV

const envPATHS = {
    development:".env.development",
    production:".env.production"
}

dotenv.config({path: resolve(`config/${envPATHS[NODE_ENV]}`)})


export const PORT = +process.env.PORT
export const SALT_ROUNDS = process.env.SALT_ROUNDS
export const DB_URI = process.env.DB_URI
export const ACCESS_SECRET_KEY = process.env.ACCESS_SECRET_KEY
export const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY
export const PREFIX = process.env.PREFIX
export const EMAIL = process.env.EMAIL;
export const PASS  = process.env.PASS;
