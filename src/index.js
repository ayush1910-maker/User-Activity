import express from "express";
import cors from "cors";
import database from "./db/db.js";
import config from "./db/envConfig.js";
import path from "path";
import { createServer } from "http";
import { swaggerUi, swaggerSpec } from "./utils/swagger.js";
import { fileURLToPath } from "url";

import paymentRouter from "./route/paymentGateway.route.js";
import userRouter from "./route/user.route.js";

const app = express();
const server = createServer(app);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());


app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/payment-success", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "stripe.html"));
});

app.get("/payment-failed", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "stripe.html"));
});

app.get("/", (req, res) => {
  res.json({ message: "Hello from the server" });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/payment", paymentRouter);
app.use("/api/user", userRouter);

database;
console.log(`Database connected to url ${database.url}`);

server.listen(config.PORT, config.HOST, () => {
  console.log(`🚀 Server running at http://${config.HOST}:${config.PORT}`);
});
