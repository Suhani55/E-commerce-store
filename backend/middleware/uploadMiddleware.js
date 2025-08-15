import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

// Storage setup
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "ecommerce-products", // folder name in Cloudinary
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

// Multer upload middleware
const upload = multer({ storage });

export default upload;
