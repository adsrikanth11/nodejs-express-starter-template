import Joi from "joi";

const bool = Joi.boolean().truthy("true").falsy("false");

const expiry = Joi.string().pattern(/^\d+(ms|s|m|h|d)$/);

export const envSchema = Joi.object({
   // ===============================
   // App
   // ===============================
   NODE_ENV: Joi.string().valid("development", "production", "test").required(),

   PORT: Joi.number().default(3000),

   BASE_URL: Joi.string().uri().required(),
   CLIENT_URL: Joi.string().uri().required(),

   // ===============================
   // MySQL
   // ===============================
   DB_HOST: Joi.string().required(),
   DB_PORT: Joi.number().required(),
   DB_USER: Joi.string().required(),
   DB_PASSWORD: Joi.string().allow("").optional(),
   DB_NAME: Joi.string().required(),

   // ===============================
   // Redis
   // ===============================
   REDIS_HOST: Joi.string().required(),
   REDIS_PORT: Joi.number().required(),
   REDIS_PASSWORD: Joi.string().allow("").optional(),

   // ===============================
   // JWT
   // ===============================
   JWT_ACCESS_SECRET: Joi.string().min(32).required(),
   JWT_REFRESH_SECRET: Joi.string().min(32).required(),

   ACCESS_TOKEN_EXPIRES: expiry.required(),
   REFRESH_TOKEN_EXPIRES: expiry.required(),

   // ===============================
   // Cookies
   // ===============================
   COOKIE_SECURE: bool.required(),
   COOKIE_SAME_SITE: Joi.string().valid("strict", "lax", "none").required(),

   // ===============================
   // SMTP
   // ===============================
   SMTP_HOST: Joi.string().required(),
   SMTP_PORT: Joi.number().required(),
   SMTP_SECURE: bool.required(),
   SMTP_USER: Joi.string().email().required(),
   SMTP_PASS: Joi.string().required(),

   EMAIL_FROM: Joi.string().email().required(),

   EMAIL_VERIFICATION_TIME: Joi.number().required(),
   RESET_PASSWORD_TIME: Joi.number().required(),

   // ===============================
   // Swagger
   // ===============================
   SWAGGER_USER: Joi.string().required(),
   SWAGGER_PASS: Joi.string().required(),
   SWAGGER_AUTH: bool.required(),
})
   .required()
   .unknown()

   // ===============================
   // Cookie rule
   // ===============================
   .custom((env, helpers) => {
      if (env.COOKIE_SAME_SITE === "none" && env.COOKIE_SECURE !== true) {
         return helpers.message(
            "COOKIE_SECURE must be true when COOKIE_SAME_SITE is 'none'"
         );
      }
      return env;
   });
