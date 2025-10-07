// /routes/fileRoutes.js
const express = require("express");
const multer = require("multer");
const { uploadFile, getFile, deleteFile } = require("../controllers/fileController.js");
const { authMiddleware } = require("../middleware/auth.js");
const { apiLimiter } = require("../middleware/rateLimiter.js");

const router = express.Router();

// Multer with file size limit (10 MB)
const upload = multer({
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

router.post("/upload", authMiddleware, apiLimiter, upload.single("file"), uploadFile);
router.get("/:id", authMiddleware, apiLimiter, getFile);
router.delete("/:id", authMiddleware, apiLimiter, deleteFile);

export default router;
