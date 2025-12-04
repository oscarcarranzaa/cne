import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import cneRouter from "./router/index.route";
import { cneHistoryController } from "@controller/cneHistory";

const app = express();

app.set("port", process.env.PORT || 4000);

const server = createServer(app);
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.static("./public"));
setInterval(async () => {
  try {
    console.log("Ejecutando");
    await cneHistoryController.addHistory();
  } catch (err) {
    console.error("Error en addHistory:", err);
  }
}, 60 * 1000);

app.use("/api", cneRouter);
server.listen(app.get("port"));
console.log("Servidor corriendo en el puerto: ", app.get("port"), "🚀🚀🚀");
