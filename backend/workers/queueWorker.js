// /workers/queueWorker.js
const postUploadQueue = require("../jobs/postUploadJob.js");

// Process jobs
postUploadQueue.process(async (job, done) => {
  try {
    console.log("📥 Processing job:", job.id, job.data);

    // Example: simulate virus scan or thumbnail generation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(`✅ Job ${job.id} completed for file: ${job.data.filename}`);
    done(); // mark job as complete
  } catch (error) {
    console.error("❌ Job failed:", error.message);
    done(new Error(error.message));
  }
});
