

export const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.body.validate(req.body);

    if (error) {
      return next(new Error(error.message, { cause: 400 }));
    }

    next();
  };
};