import Joi from "joi";

export const saveCareerSchema = {
  body: Joi.object({
    skills: Joi.array().items(Joi.string()).required(),
    interests: Joi.array().items(Joi.string()).required()
  })
};