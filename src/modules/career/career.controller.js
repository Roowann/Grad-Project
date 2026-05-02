import { Router } from "express";
import { validate } from "../../common/middleware/validation.js";
import { saveCareerSchema } from "./career.validation.js";
import { authentication } from "../../common/middleware/authentication.js";
import * as CS from "./career.service.js";
import * as AI from "./ai.service.js";

const careerRouter = Router();

// save skills & interests
careerRouter.post(
  "/save-skills",
  authentication,
  validate(saveCareerSchema),
  CS.saveCareerData
);

// AI recommendation
careerRouter.get(
  "/recommend",
  authentication,
  AI.getRecommendationService
);

export default careerRouter;