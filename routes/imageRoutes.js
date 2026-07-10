import express from "express";
import upload from "../middleware/upload.js";
import {
  uploadPage,
  uploadImage,
} from "../controllers/imageController.js";

const router = express.Router();

// Show Upload Page
router.get("/upload/:id", uploadPage);

// Upload Image
router.post("/upload/:id", upload.single("image"), uploadImage);

export default router;