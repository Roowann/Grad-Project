    import studentModel from "../../DB/models/student.model.js";
    import * as db_service from "../../DB/db.service.js"
    import bcrypt from "bcrypt"
    import { ACCESS_SECRET_KEY, REFRESH_SECRET_KEY, SALT_ROUNDS } from "../../../config/config.service.js";
    import { Generatetoken } from "../../common/middleware/utils/token.service.js";
    import { GenderEnum } from "../../common/enum/user.enum.js";
    import { successResponse } from "../../common/middleware/utils/security/response.success.js";
    import { sendEmail } from "../../common/middleware/utils/email/send.email.js";
    import { EmailTemplate } from "../../common/middleware/utils/email/email.template.js";
    import { hash } from "../../common/middleware/utils/security/hash.security.js";



    export const signUp = async (req, res, next) => {
  try {
    const { userName, email, password, DOB, University, location, gender } = req.body;

    const exist = await db_service.findOne({
      model: studentModel,
      filter: { email }
    });

    if (exist) {
      return next(new Error("Email already exists", { cause: 409 }));
    }

    const studentInstance = new studentModel({
      email,
      password,
      DOB,
      University,
      location,
      gender: GenderEnum[gender]
    });

    studentInstance.userName = userName;
    const student = await studentInstance.save();

    const access_token = Generatetoken({
      payload: { id: student._id, email: student.email },
      secret_key: ACCESS_SECRET_KEY,
      options: { expiresIn: "1d" }
    });

    const refresh_token = Generatetoken({
      payload: { id: student._id, email: student.email },
      secret_key: REFRESH_SECRET_KEY,
      options: { expiresIn: "1y" }
    });

    return res.status(201).json({
      message: "User Registered Successfully",
      data: { student},
      access_token,
      refresh_token
    });

  } catch (err) {
    next(err);
  }
};
    // ================== LOGIN ==================
    export const logIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const student = await studentModel.findOne({ email });


        if (!student) {
        return next(new Error("Invalid email or password", { cause: 401 }));
        }
        
        const match = await student.comparePassword(password);    
        
        if (!match) {
        return next(new Error("Invalid email or password", { cause: 401 }));
        }

        const access_token = Generatetoken({
        payload: { id: student._id, email: student.email },
        secret_key: ACCESS_SECRET_KEY,
        options: { expiresIn: "1d" }
        });

        const refresh_token = Generatetoken({
        payload: { id: student._id, email: student.email },
        secret_key: REFRESH_SECRET_KEY,
        options: { expiresIn: "1y" }
        });

        return res.status(200).json({
        message: "Login successful",
        access_token,
        refresh_token
        });

    } catch (err) {
        next(err);
    }
    };

    // ================== FORGET PASSWORD ==================
    export const forgetPassword = async (req, res, next) => {
    try {
        const { email } = req.body;

        const user = await studentModel.findOne({ email });

        if (!user) {
        return res.json({ message: "If email exists, OTP sent" });
        }

        if (user.otpBlockedUntil && user.otpBlockedUntil > Date.now()) {
        return next(new Error("Try again later"));
        }

        if (user.otpExpires && user.otpExpires > Date.now()) {
        return next(new Error("OTP already sent, wait 5 minutes"));
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const hashedOTP = await bcrypt.hash(otp, 10);

        user.otp = hashedOTP;
        user.otpExpires = Date.now() + 5 * 60 * 1000;
        user.otpAttempts = 0;
        user.otpVerified = false;

        await user.save();

        await sendEmail({
        to: email,
        subject: "Reset Password OTP",
        html: EmailTemplate(otp)
        });

        res.json({ message: "OTP sent" });

    } catch (err) {
        next(err);
    }
    };

    // ================== VERIFY OTP ==================
    export const verifyOTP = async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        const user = await studentModel.findOne({ email });
        if (!user) return next(new Error("Invalid request"));

        if (!user.otpExpires || user.otpExpires < Date.now()) {
        return next(new Error("OTP expired"));
        }

        const match = await bcrypt.compare(otp, user.otp);

        if (!match) {
        user.otpAttempts += 1;

        if (user.otpAttempts >= 3) {
            user.otpBlockedUntil = Date.now() + 15 * 60 * 1000;
        }

        await user.save();
        return next(new Error("Invalid OTP"));
        }

        user.otpVerified = true;
        user.otpAttempts = 0;

        await user.save();

        res.json({ message: "OTP verified" });

    } catch (err) {
        next(err);
    }
    };

    // ================== RESET PASSWORD ==================
    export const resetPassword = async (req, res, next) => {
    try {
        const { email, newPassword } = req.body;

        const user = await studentModel.findOne({ email });
        if (!user) return next(new Error("Invalid request"));

        if (!user.otpVerified) {
        return next(new Error("OTP not verified"));
        }

        // const hashedPassword = await bcrypt.hash(newPassword, Number(SALT_ROUNDS));

        user.password = newPassword;

        user.otp = null;
        user.otpExpires = null;
        user.otpAttempts = 0;
        user.otpBlockedUntil = null;
        user.otpVerified = false;

        await user.save();

        res.json({ message: "Password reset successful" });

    } catch (err) {
        next(err);
    }
    };

    export const getProfile = async(req,res,next)=>{
   

    successResponse({res,data:req.user})


}