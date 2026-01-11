import { Response, Request, NextFunction } from "express";
import { shortenUrlSchema } from "../schemas/url";

export const shortenUrlValidator = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { body } = req;

  try {
    const parsedBody = shortenUrlSchema.parse(body);

    req.body = parsedBody;
    next();
  } catch (error) {
    next(error);
  }
};
