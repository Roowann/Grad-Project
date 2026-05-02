import joi from "joi";
import { GenderEnum } from "../../common/enum/user.enum.js";


export const signUpSchema = {
    body: joi.object({
        userName:joi.string().required(),
        email: joi.string().email().required(),        
        password: joi.string().min(6).max(100).required(),
        DOB: joi.date().required(),
        University: joi.string().optional(),
        location: joi.string().required(),
        gender:joi.string().valid(...Object.values(GenderEnum)).required()
    })}


export const logInSchema = {
    body: joi.object({
        email: joi.string().email().required(),
        password: joi.string()
    }).required()
}    

