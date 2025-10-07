// /services/s3Service.js
const AWS = require("aws-sdk");
const dotenv = require("dotenv");

dotenv.config();

// Configure AWS S3
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

// Upload file to S3
export const uploadToS3 = async (fileBuffer, fileName, mimeType) => {
  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: `uploads/${Date.now()}-${fileName}`,
    Body: fileBuffer,
    ContentType: mimeType,
  };

  const data = await s3.upload(params).promise();
  return data; // contains file URL & key
};

// Download file = require(S3
export const getFileFromS3 = (fileKey) => {
  const params = { Bucket: process.env.AWS_BUCKET, Key: fileKey };
  return s3.getObject(params).createReadStream();
};

// Delete file = require(S3
export const deleteFromS3 = async (fileKey) => {
  const params = { Bucket: process.env.AWS_BUCKET, Key: fileKey };
  return s3.deleteObject(params).promise();
};
