import express from "express";
import { addProducts } from "../Controllers/Food.js";

const router = express.Router();
router.post("/add", addProducts);

export default router;
