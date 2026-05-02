import { Router } from "express";
import * as US from "./student.service.js"
import * as UV from "./student.validation.js"
import { validate } from "../../common/middleware/validation.js";
import { authentication } from "../../common/middleware/authentication.js";

const studentRouter = Router()

studentRouter.post("/register",validate(UV.signUpSchema),US.signUp)
studentRouter.post("/login",validate(UV.logInSchema),US.logIn)
studentRouter.post("/forget-password", US.forgetPassword);
studentRouter.post("/reset-password", US.resetPassword);
studentRouter.post("/verify-otp", US.verifyOTP);
studentRouter.get("/profile", authentication, US.getProfile);

export default studentRouter 