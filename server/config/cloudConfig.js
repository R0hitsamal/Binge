import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";

// Load env vars immediately
dotenv.config();

// Verify Cloudinary credentials are loaded
console.log('[CLOUDINARY] Config status:');
console.log('  - CLOUD_NAME:', process.env.CLOUD_NAME ? '✓' : '❌ MISSING');
console.log('  - API_KEY:', process.env.API_KEY ? '✓' : '❌ MISSING');
console.log('  - API_SECRET:', process.env.API_SECRET ? '✓' : '❌ MISSING');

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => {
    console.log(`[CloudinaryStorage] Processing file: ${file.fieldname} - ${file.originalname}`);
    return {
      folder: "Video-streamming",
      resource_type: file.fieldname === 'thumbnail' ? 'image' : 'video',
    };
  },
});

export default cloudinary;
export const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 * 1024, // 5GB for videos
  },
});
