// app.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const fileRoutes = require("./routes/fileRoutes.js");
const userRoutes = require("./routes/userRoutes");
const { errorHandler } = require("./middleware/errorHandler.js");
const logger = require("./utils/logger.js");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(helmet()); // secure headers
app.use(express.json());
app.use(morgan("dev")); // request logs

// MongoDB connection
const connectDB = require('./config/connectDB');
connectDB();


// Routes
app.use("/api/files", fileRoutes);
app.use("/api/users", userRoutes);


// Error handling (last middleware)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`));
