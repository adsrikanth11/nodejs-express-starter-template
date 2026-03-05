import process from "process";
import dotenv from "dotenv";
import { envSchema } from "../validations/env.validation.js";
import logger from "./logger.config.js";

// Load correct env file dynamically
dotenv.config({
   path: `.env.${process.env.NODE_ENV || "development"}`,
});

// Validate env
const { value: envVars, error } = envSchema.validate(process.env, {
   abortEarly: false,
   convert: true,
});

if (error) {
   logger.error(
      `❌ Env validation error:\n${error.details
         .map(x => x.message)
         .join("\n")}`
   );
} else {
   logger.info("✅ Environment validated successfully");
}

export default {
   // ===============================
   // App
   // ===============================
   port: envVars.PORT,
   nodeEnv: envVars.NODE_ENV,
   baseUrl: envVars.BASE_URL,
   clientUrl: envVars.CLIENT_URL,

   // ===============================
   // MySQL
   // ===============================
   mysql: {
      host: envVars.DB_HOST,
      port: envVars.DB_PORT,
      user: envVars.DB_USER,
      password: envVars.DB_PASSWORD,
      database: envVars.DB_NAME,
   },

   // ===============================
   // Redis
   // ===============================
   redis: {
      host: envVars.REDIS_HOST,
      port: envVars.REDIS_PORT,
      password: envVars.REDIS_PASSWORD,
   },

   // ===============================
   // JWT
   // ===============================
   jwt: {
      accessSecret: envVars.JWT_ACCESS_SECRET,
      refreshSecret: envVars.JWT_REFRESH_SECRET,
      accessExpiry: envVars.ACCESS_TOKEN_EXPIRES,
      refreshExpiry: envVars.REFRESH_TOKEN_EXPIRES,
   },

   // ===============================
   // Cookies
   // ===============================
   cookie: {
      secure: envVars.COOKIE_SECURE,
      sameSite: envVars.COOKIE_SAME_SITE,
   },

   // ===============================
   // SMTP / Mail
   // ===============================
   smtp: {
      host: envVars.SMTP_HOST,
      port: envVars.SMTP_PORT,
      secure: envVars.SMTP_SECURE,
      user: envVars.SMTP_USER,
      pass: envVars.SMTP_PASS,
      from: envVars.EMAIL_FROM,
   },

   email: {
      verificationExpiry: envVars.EMAIL_VERIFICATION_TIME,
      resetPasswordExpiry: envVars.RESET_PASSWORD_TIME,
   },

   // ===============================
   // Swagger Auth
   // ===============================
   swagger: {
      enabled: envVars.SWAGGER_AUTH,
      user: envVars.SWAGGER_USER,
      pass: envVars.SWAGGER_PASS,
   },
};
