import { getRecommendationService } from "./ai.service.js";

export const getRecommendation = async (req, res, next) => {
  try {
    const result = await getRecommendationService(req.user._id);

    res.json({ recommendation: result });

  } catch (err) {
    next(err);
  }
};