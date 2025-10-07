// /controllers/fileController.js
const { uploadToS3, deleteFromS3 } =require("../services/s3Service.js");
const { generatePresignedUrl } =require("../utils/generatePresignedUrl.js");
const File =require("../models/fileModel.js");
const { addPostUploadJob } =require("../jobs/postUploadJob.js");

export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      const err = new Error("No file uploaded");
      err.status = 400;
      throw err;
    }

    const file = req.file;

    const s3Result = await uploadToS3(file.buffer, file.originalname, file.mimetype);

    const newFile = await File.create({
      filename: file.originalname,
      size: file.size,
      s3Key: s3Result.Key,
      uploadedBy: req.user?.id || "anonymous",
    });

    await addPostUploadJob({
      fileId: newFile._id,
      filename: newFile.filename,
      s3Key: newFile.s3Key,
      uploadedBy: newFile.uploadedBy,
    });

    res.status(201).json({
      message: "File uploaded successfully",
      file: newFile,
      s3Url: s3Result.Location,
    });
  } catch (error) {
    next(error); // pass to global errorHandler
  }
};

export const getFile = async (req, res, next) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      const err = new Error("File not found");
      err.status = 404;
      throw err;
    }

    const url = generatePresignedUrl(file.s3Key);
    res.json({ presignedUrl: url });
  } catch (error) {
    next(error);
  }
};

export const deleteFile = async (req, res, next) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      const err = new Error("File not found");
      err.status = 404;
      throw err;
    }

    await deleteFromS3(file.s3Key);
    await file.deleteOne();

    res.json({ message: "File deleted successfully" });
  } catch (error) {
    next(error);
  }
};
