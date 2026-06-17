import express from "express";
import type { Express } from "express";
import cors from "cors";

const app: Express = express();

app.use(
  cors({
    origin: [
      process.env.CLIENT_URL!,
      process.env.EXPO_CLIENT_URL!,
      "http://192.168.137.1:8081",
      "http://localhost:3000",
      "http://localhost:8081",
    ],
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.options(/.*/, cors());

app.use(express.json());

app.get("/", (_req: any, res: any) => {
  return res.status(200).json({ message: "Server up n running ..." });
});

export default app;
