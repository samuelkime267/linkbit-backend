import express from "express";
import { PORT } from "./config/env";
import { connectDb } from "./utils";
import userRouter from "./routes/user.routes";
import authRouter from "./routes/auth.routes";
import { errorMiddleware } from "./middleware";
import cookieParser from "cookie-parser";
import cors from "cors";
import Counter from "./models/counter.model";
import { COUNTER_KEYS } from "./config/constants";
import mongoose from "mongoose";
import urlRouter from "./routes/url.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/users", userRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/urls", urlRouter);

app.use(errorMiddleware);

connectDb(async () => {
  await Counter.findOneAndUpdate(
    { _id: COUNTER_KEYS.URL },
    { $setOnInsert: { seq: 0 } },
    { upsert: true }
  );

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
