import process from "process";
import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const env = process.env.NODE_ENV || "development";
const TIMESTAMP_FORMAT = "YYYY-MM-DD HH:mm:ss.SSS A";

// Define custom log levels
const levels = {
   error: 0,
   warn: 1,
   info: 2,
   http: 3,
   debug: 4,
};

// Custom format for development (simple and clean with timestamp, level, and message)
const devFormat = printf(({ level, message, timestamp, stack, ...meta }) => {
   const metaString = Object.keys(meta).length
      ? ` ${JSON.stringify(meta)}`
      : "";
   const stackString = stack ? `\n${stack}` : "";
   return `${timestamp} ${level}: ${message}${metaString}${stackString}`;
});

// Console format with colors (for development only)
const consoleFormat =
   env === "production"
      ? combine(
           timestamp({ format: TIMESTAMP_FORMAT }),
           errors({ stack: true }),
           json()
        )
      : combine(
           timestamp({ format: TIMESTAMP_FORMAT }),
           errors({ stack: true }),
           colorize(),
           devFormat
        );

// File format without colors
const fileFormat = combine(
   timestamp({ format: TIMESTAMP_FORMAT }),
   errors({ stack: true }),
   env === "production" ? json() : devFormat
);

const logger = winston.createLogger({
   levels,
   level: env === "production" ? "info" : "debug",
   format: fileFormat,
   transports: [
      // Console transport with colors
      new winston.transports.Console({
         level: env === "production" ? "info" : "debug",
         format: consoleFormat,
      }),
      // File transport for all logs with daily rotation
      new DailyRotateFile({
         filename: "logs/application-%DATE%.log",
         datePattern: "YYYY-MM-DD",
         maxSize: "20m", // Rotate after 20MB
         maxFiles: "14d", // Keep logs for 14 days
         level: "info",
         format: fileFormat,
      }),
      // File transport for error logs only with daily rotation
      new DailyRotateFile({
         filename: "logs/error-%DATE%.log",
         datePattern: "YYYY-MM-DD",
         maxSize: "20m",
         maxFiles: "14d",
         level: "error",
         format: fileFormat,
      }),
   ],
   // Handle uncaught exceptions with separate file
   exceptionHandlers: [
      new DailyRotateFile({
         filename: "logs/exceptions-%DATE%.log",
         datePattern: "YYYY-MM-DD",
         maxSize: "20m",
         maxFiles: "14d",
         format: fileFormat,
      }),
   ],
   // Handle unhandled promise rejections with separate file
   rejectionHandlers: [
      new DailyRotateFile({
         filename: "logs/rejections-%DATE%.log",
         datePattern: "YYYY-MM-DD",
         maxSize: "20m",
         maxFiles: "14d",
         format: fileFormat,
      }),
   ],
   exitOnError: false,
});

export default logger;

logger.info("Logger initialized successfully", {
   env,
   level: logger.level,
   timestamp: new Date().toISOString(),
});

logger.warn("This is a warning message", {
   env,
   level: logger.level,
   timestamp: new Date().toISOString(),
});

logger.debug("This is a debug message", {
   env,
   level: logger.level,
   timestamp: new Date().toISOString(),
});

// logger.error("This is an error message", {
//    env,
//    level: logger.level,
//    timestamp: new Date().toISOString(),
//    stack: new Error("Sample error for testing").stack,
// });

// logger.error(
//    "Simulated uncaught exception",
//    new Error("Simulated uncaught exception")
// );
// logger.error(
//    "Simulated unhandled rejection",
//    new Error("Simulated unhandled rejection")
// );
