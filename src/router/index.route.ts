import express from "express";

const cneRouter = express.Router();
import { cneController } from "../controller/cne";

cneRouter.get("/cne", cneController.getCNE);

export default cneRouter;
