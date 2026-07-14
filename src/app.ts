import express from "express";
import productRoute from "./routes/product.route.js";

const app = express();

app.use(express.json());

app.use(productRoute);

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is running",
  });
});

export default app;
