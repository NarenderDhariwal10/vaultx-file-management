// /jobs/postUploadJob.js
const Queue = require("bull");
const dotenv = require("dotenv");

dotenv.config();

// Redis connection
const postUploadQueue = new Queue("post-upload-queue", {
  redis: {
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: process.env.REDIS_PORT || 6379,
  },
});

// Add a job to queue
export const addPostUploadJob = async (fileData) => {
  await postUploadQueue.add(fileData, {
    attempts: 3, // retry if failed
    backoff: 5000, // wait 5s before retry
    removeOnComplete: true,
    removeOnFail: false,
  });
};

export default postUploadQueue;
