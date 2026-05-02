import * as db_service from "../../DB/db.service.js";
import { ACCESS_SECRET_KEY, PREFIX } from "../../../config/config.service.js";
import studentModel from "../../DB/models/student.model.js";
import { VerifyToken } from "./utils/token.service.js";


export const authentication = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      return next(new Error("Token is required", { cause: 401 }));
    }

    const [prefix, token] = authorization.split(" ");

    if (prefix !== PREFIX) {
      return next(new Error("Invalid token prefix", { cause: 401 }));
    }

    const decoded = VerifyToken({ token, secret_key: ACCESS_SECRET_KEY });

    if (!decoded?.id) {
      return next(new Error("Invalid token", { cause: 401 }));
    }

    const user = await db_service.findOne({
      model: studentModel,
      filter: { _id: decoded.id }
    });

    if (!user) {
      return next(new Error("User not found", { cause: 404 }));
    }

    req.user = user;

    next();
  } catch (err) {
    next(err);
  }
};