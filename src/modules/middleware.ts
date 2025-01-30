import {validationResult} from "express-validator";

export const handleMiddlewareError = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400);
    res.send({ errors: errors.array() });
  } else {
    next();
  }
};
