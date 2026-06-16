import express from "express";

const app = express();

const port = process.env.PORT || 5000;

app.get("/", async (_req: any, res: any) => {
  return res.status(200).json({ message: "Server up n running ..." });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}...`);
});
