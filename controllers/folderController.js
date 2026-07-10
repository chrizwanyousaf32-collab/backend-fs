import Folder from "../models/Folder.js";
import Image from "../models/Image.js";

// Home Page
export const homePage = async (req, res) => {
  try {
    const folders = await Folder.find().sort({ createdAt: -1 });

    res.render("home", { folders });
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

// Create Folder
export const createFolder = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.redirect("/");
    }

    const exists = await Folder.findOne({ name });

    if (exists) {
      return res.redirect("/");
    }

    await Folder.create({
      name,
    });

    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

// Open Folder
export const openFolder = async (req, res) => {
  try {
    const folder = await Folder.findById(req.params.id);

    if (!folder) {
      return res.status(404).send("Folder not found");
    }

    const images = await Image.find({
      folder: folder._id,
    }).sort({ createdAt: -1 });

    res.render("folder", {
      folder,
      images,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};