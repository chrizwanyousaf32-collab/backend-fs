import express from "express";
import {
  homePage,
  createFolder,
  openFolder,
} from "../controllers/folderController.js";

const router = express.Router();

// Home
router.get("/", homePage);

// Create Folder
router.post("/folder", createFolder);

// Open Folder
router.get("/folder/:id", openFolder);

export default router;