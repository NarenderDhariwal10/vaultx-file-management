// /utils/generatePresignedUrl.js
const AWS = require("aws-sdk");
const dotenv = require("dotenv");

dotenv.config();

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

// Generate a presigned URL (default 1 hour expiry)
export const generatePresignedUrl = (fileKey, expiresIn = 3600) => {
  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: fileKey,
    Expires: expiresIn,
  };

  return s3.getSignedUrl("getObject", params);
};
