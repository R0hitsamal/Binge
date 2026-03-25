import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import DbConnection from "./config/db.js";

import userRouter from "./router/user.js";
import videoRouter from "./router/video.js";
import commentRouter from "./router/comment.js";
import watchHistoryRouter from "./router/watchHistory.js";

dotenv.config();

const app = express();

// Configure middleware in correct order
// Only parse JSON for non-multipart requests
app.use((req, res, next) => {
  // Skip JSON parsing for file upload endpoints
  if (req.path === '/api/video/uploadVideo' && req.method === 'POST') {
    return next();
  }
  express.json()(req, res, next);
});

app.use(express.urlencoded({ extended: true }));
app.use(cors());

DbConnection();

app.use("/api/auth", userRouter);
app.use("/api/video", videoRouter);
app.use("/api/comments", commentRouter);
app.use("/api/watchHistory", watchHistoryRouter);

app.listen(5000, () => {
  console.log("App is listining to port 5000");
});
