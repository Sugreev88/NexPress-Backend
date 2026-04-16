import fs from "fs";
import path from "path";
import { configDotenv } from "dotenv";
configDotenv({ quiet: true });

//--logs directory--//
const LOG_DIRECTORY = process.cwd();

//logs directory where all logs were stored//
const { DELETE_LOG_FILE_DAYS } = process.env;

//get predefined log level//
const define_logLevel = () => {
  const logLevel = process.env.LOG_LEVEL;
  const validLevels = ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"];
  const level = validLevels.includes(logLevel) ? logLevel : "INFO";
  return level;
};
const logLevel = define_logLevel();

// Directory to store log files (relative to the main file)
const logDirectory = path.join(LOG_DIRECTORY, "logs");

// Ensure the log directory exists
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory);
}

//Function to get today's log file name//
function getLogFileName() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0"); // Month (01-12)
  const dd = String(today.getDate()).padStart(2, "0"); // Day (01-31)
  return `application-${yyyy}-${mm}-${dd}.json`;
}

// Function to log messages in JSON format
function logMessage(level, message, meta = {}) {
  const timestamp = new Date().toISOString(); // Current timestamp

  // Log entry as a JSON object
  const logEntry = {
    timestamp,
    level: level.toUpperCase(),
    message,
    meta, // Additional metadata (e.g., request details)
  };

  // Determine the log file name
  const logFileName = path.join(logDirectory, getLogFileName());

  // If the file exists, append the log entry; otherwise, create the file
  if (fs.existsSync(logFileName)) {
    // Append log entry to existing file
    const logs = JSON.parse(fs.readFileSync(logFileName, "utf8"));
    logs.push(logEntry); // Add the new log entry
    fs.writeFileSync(logFileName, JSON.stringify(logs, null, 2), "utf8");
  } else {
    // Create a new file with the first log entry
    fs.writeFileSync(logFileName, JSON.stringify([logEntry], null, 2), "utf8");
  }
}

// Middleware to log API request details
const logsHandler = (req, res, next) => {
  const start = Date.now(); // Start time of the request
  const originalSend = res.send; // Save the original res.send method
  let responseBody; // To capture the response body
  // Override res.send to capture the response body
  res.send = function (body) {
    responseBody = body; // Capture the response body
    originalSend.call(this, body); // Call the original res.send with the body
  };

  // Listen for the response finish event to log the response details
  res.on("finish", () => {
    const duration = Date.now() - start; // Calculate response time

    const requestHeaders = req.headers;
    //remove jwt token from requestHeaders//
    if (requestHeaders.hasOwnProperty("authorization")) {
      delete requestHeaders.authorization;
    }

    const httpStatusCode = res.statusCode;
    const logDetails = {
      method: req.method,
      url: req.originalUrl,
      headers: requestHeaders,
      body: req.body,
      query: req.query,
      statusCode: httpStatusCode,
      responseTime: `${duration}ms`,
      responseBody: responseBody,
    };

    //--logs level hierarchy--//
    if (logLevel == "DEBUG") {
      logMessage(logLevel, "API Request", logDetails);
    } else if (logLevel == "INFO") {
      logMessage(logLevel, "API Request", logDetails);
    } else if (
      logLevel == "WARNING" &&
      (checkHttpStatus_Code(httpStatusCode, 3) ||
        checkHttpStatus_Code(httpStatusCode, 4) ||
        checkHttpStatus_Code(httpStatusCode, 5))
    ) {
      logMessage(logLevel, "API Request", logDetails);
    } else if (
      logLevel == "ERROR" &&
      (checkHttpStatus_Code(httpStatusCode, 4) ||
        checkHttpStatus_Code(httpStatusCode, 5))
    ) {
      logMessage(logLevel, "API Request", logDetails);
    } else if (
      logLevel == "CRITICAL" &&
      checkHttpStatus_Code(httpStatusCode, 5)
    ) {
      logMessage(logLevel, "API Request", logDetails);
    }
  });
  next();
};

//Helper function to check if the HTTP status code starts with a certain number//
const checkHttpStatus_Code = (httpStatus, startsWith) => {
  if (httpStatus.toString().startsWith(startsWith)) {
    return true;
  } else {
    return false;
  }
};

//delete old log files (older than DELETE_LOG_FILE_DAYS)//
const deleteOldLogFiles = () => {
  const files = fs.readdirSync(logDirectory); // Read files in the log directory
  const now = new Date();

  // Loop through each file in the directory
  files.forEach((file) => {
    const filePath = path.join(logDirectory, file);
    const stats = fs.statSync(filePath); // Get file stats (includes last modified date)
    const lastModified = new Date(stats.mtime); // Last modified date
    const ageInDays = (now - lastModified) / (1000 * 3600 * 24); // Calculate file age in days

    // If the file is older than DELETE_LOG_FILE_DAYS days,then delete it
    if (ageInDays > DELETE_LOG_FILE_DAYS) {
      fs.unlinkSync(filePath); // Delete the file
      console.log(`Deleted old log file: ${file}`);
    }
  });
};

//check for logs file older than DELETE_LOG_FILE_DAYS after every 12 hours//
setInterval(deleteOldLogFiles, 12 * 60 * 60 * 1000);

// Utility function for conditional debug logging
function debugLog(message) {
  if (logLevel === "DEBUG") {
    console.debug(message);
  }
}

export { logsHandler, debugLog };
