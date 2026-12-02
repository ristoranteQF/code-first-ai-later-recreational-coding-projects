import express from "express";
import cors from "cors";
import router from "./routes/routes.js";
import type { Request, Response, NextFunction } from "express";
import authRouter from "./routes/authRoutes.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());
app.use("/todos", router);
app.use("/auth", authRouter);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});


export default app;