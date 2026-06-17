import express from "express";
import type { Express } from "express";

const app: Express = express();

app.get("/", (_req: any, res: any) => {
  return res.status(200).json({ message: "Server up n running ..." });
});

export default app;
