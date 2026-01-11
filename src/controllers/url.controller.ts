import { NextFunction, Request, Response } from "express";
import { ShortenUrlType } from "../schemas/url";
import Url from "../models/url.model";
import { UserDocument } from "../models/user.model";
import { CustomError } from "../types";
import Counter from "../models/counter.model";
import { COUNTER_KEYS } from "../config/constants";
import { encodeBase62 } from "../utils";

export const shortenUrl = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { url } = req.body as ShortenUrlType;
    const user = req.user as UserDocument;

    const existingUrl = await Url.findOne({ url });
    if (existingUrl) {
      const error = new Error("Url already exists") as CustomError;
      error.statusCode = 400;
      throw error;
    }
    const counter = await Counter.findOneAndUpdate(
      { _id: COUNTER_KEYS.URL },
      { $inc: { seq: 1 } },
      { new: true }
    );

    if (!counter) {
      const error = new Error("Could not generate URL ID") as CustomError;
      error.statusCode = 400;
      throw error;
    }

    const token = encodeBase62(counter.seq);

    const createdUrl = await Url.create([
      { url, token, user: user._id, id: counter.seq },
    ]);

    res.status(200).json({
      message: "Url shortened successfully",
      success: true,
      data: createdUrl,
    });
  } catch (error) {
    next(error);
  }
};

export const redirectUrl = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as String;
    const url = await Url.findOne({ id });
    if (!url) {
      const error = new Error("Url not found") as CustomError;
      error.statusCode = 404;
      throw error;
    }
    res.redirect(302, url.url);
  } catch (error) {
    next(error);
  }
};

export const updateUrl = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as String;
    const { url } = req.body as ShortenUrlType;

    const existingUrl = await Url.findOne({ id });
    if (!existingUrl) {
      const error = new Error("Url not found") as CustomError;
      error.statusCode = 404;
      throw error;
    }
    if (existingUrl.url === url) {
      const error = new Error("No changes detected") as CustomError;
      error.statusCode = 400;
      throw error;
    }

    await Url.updateOne({ id }, { url });

    res.status(200).json({
      message: "Url updated successfully",
      success: true,
      data: { ...existingUrl.toObject(), url },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUrl = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as String;
    const url = await Url.findOne({ id });
    if (!url) {
      const error = new Error("Url not found") as CustomError;
      error.statusCode = 404;
      throw error;
    }

    await Url.deleteOne({ id });

    res.status(200).json({
      message: "Url deleted successfully",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

export const getUrl = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as String;
    const url = await Url.findOne({ id });
    if (!url) {
      const error = new Error("Url not found") as CustomError;
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      message: "Url gotten successfully",
      success: true,
      data: url,
    });
  } catch (error) {
    next(error);
  }
};
