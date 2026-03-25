import express from "express";
import { upload } from "../config/cloudConfig.js";
import { isLogin, isAdmin } from "../middleware/auth.js";
import {
  uploadVideo,
  deleteVideo,
  videos,
  getVideo,
  getAnalytics,
} from "../controller/video.js";
const router = express.Router();

// Debug middleware - log incoming requests
router.post("/uploadVideo", (req, res, next) => {
  console.log('\n[ROUTER] Incoming upload request');
  console.log('[ROUTER] Content-Type:', req.get('content-type'));
  next();
});

router.post(
  "/uploadVideo",
  isLogin,
  isAdmin,
  (req, res, next) => {
    console.log('[ROUTER] Auth passed, about to call multer');
    next();
  },
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 }
  ]),
  (err, req, res, next) => {
    // Multer error handler - must be placed right after upload middleware
    if (err) {
      console.error('[MULTER ERROR] Full error:', {
        message: err.message,
        code: err.code,
        status: err.status,
        field: err.field,
        toString: err.toString()
      });
      return res.status(400).json({ 
        message: "File upload failed: " + (err.message || err.toString() || 'Unknown error'),
        error: err.code || 'UPLOAD_ERROR'
      });
    }
    next();
  },
  (req, res, next) => {
    console.log('[ROUTER] After multer middleware');
    console.log('[ROUTER] req.files:', req.files ? 'Present' : 'MISSING');
    console.log('[ROUTER] req.body:', req.body);
    if (req.files) {
      console.log('[ROUTER] Files available:', Object.keys(req.files));
    }
    next();
  },
  uploadVideo,
);

router.get("/videos", videos);
router.get("/analytics/overview", isLogin, isAdmin, getAnalytics);
router.get("/:videoId", isLogin, getVideo);
router.delete("/:videoId", isLogin, isAdmin, deleteVideo);

export default router;