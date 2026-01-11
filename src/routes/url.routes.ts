import express from "express";
import {
  deleteUrl,
  getUrl,
  redirectUrl,
  shortenUrl,
  updateUrl,
} from "../controllers/url.controller";
import { isAuthenticated } from "../middleware";
import { shortenUrlValidator } from "../validators/url.validator";

const urlRouter = express.Router();

urlRouter.post("/", isAuthenticated, shortenUrlValidator, shortenUrl);
urlRouter.get("/redirect/:id", redirectUrl);
urlRouter.get("/:id", isAuthenticated, getUrl);
urlRouter.patch("/:id", isAuthenticated, shortenUrlValidator, updateUrl);
urlRouter.delete("/:id", isAuthenticated, deleteUrl);

export default urlRouter;
