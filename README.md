# Node.js Express Starter Template

A production-ready starter template for building robust Node.js REST APIs with Express.js (v5). This template comes pre-configured with essential tools for code quality, logging, validation, and standard enterprise architecture.

## 🚀 Features

- **Web Framework**: Express.js (v5)
- **Architecture**: Clean MVC / Service-oriented structure (`controllers`, `services`, `models`, `routes`)
- **Code Quality**: ESLint (v10) & Prettier for linting and formatting
- **Git Hooks**: Husky & Lint-staged for pre-commit checks
- **Logging**: Winston Logger with Daily Rotate File support
- **Validation**: Joi schema validation
- **Environment Management**: `dotenv` with multiple environment support

## 🛠️ Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Validation**: Joi
- **Logging**: Winston
- **Tooling**: ESLint, Prettier, Husky, Nodemon

## 📁 Folder Structure

```text
.
├── src/
│   ├── configs/        # Configuration files (env, logger, database, etc.)
│   ├── controllers/    # Route controllers (handling request/response logic)
│   ├── docs/           # API documentation files (components, paths, etc.)
│   ├── middlewares/    # Custom Express middlewares (error handling, auth, etc.)
│   ├── models/         # Database schema definitions
│   ├── routes/         # API endpoint definitions and routing
│   ├── services/       # Core business logic layer
│   ├── utils/          # Shared utility functions and classes
│   ├── validations/    # Request validation schemas (Joi)
│   ├── app.js          # Express application setup and global middleware configuration
│   └── server.js       # Main entry point that loads environments and starts the HTTP server
└── tests/              # Automated test suites (unit, integration, etc.)
```

## ⚙️ Environment Variables

The project uses multiple environment configurations. Refer to the available template files:
- `.env.example`
- `.env.development`
- `.env.production`
- `.env.test`

To set up your local environment, copy the `.env.example` file:
```bash
cp .env.example .env
```
Ensure you configure your database connection details and other necessary keys inside the newly created `.env` file.

## 📦 Installation

Ensure you have Node.js installed, then run the following to install all project dependencies:
```bash
npm install
```

## 🚀 Usage

### Development Mode
Run the application with `nodemon` for automatic reloading on code changes:
```bash
npm run dev
```

### Production Mode
Start the application normally (ensure your `.env` is configured for production):
```bash
npm start
```

## 📜 Available Scripts

The `package.json` includes several helpful scripts for your development workflow:

- `npm start` - Start the application in production mode
- `npm run dev` - Start the application in development mode with `nodemon`
- `npm run test` - Run the Jest test suite
- `npm run test:watch` - Run Jest tests in watch mode
- `npm run test:coverage` - Generate a test coverage report using Jest
- `npm run format` - Auto-format code using Prettier
- `npm run format:check` - Check code formatting compliance
- `npm run lint` - Lint code using ESLint
- `npm run lint:fix` - Fix linting errors automatically
- `npm run audit` - Run npm audit for dependency security checks
- `npm run audit:fix` - Fix npm audit security issues
- `npm run audit:fix:force` - Force fix npm audit security issues
- `npm run prepare` - Install Husky hooks (runs automatically post-install)

## 📡 API Endpoints & Database Schema

As a starter template, this project provides the foundational directory structure (`src/routes`, `src/controllers`, `src/models`) for defining your API endpoints and database schemas. 

To create a new endpoint:
1. Define the database schema in `src/models/`
2. Create the business logic in `src/services/`
3. Handle the request in `src/controllers/`
4. Define validation rules in `src/validations/`
5. Expose the route in `src/routes/`

## 🧪 Testing

This template is configured for a Node.js standard structure. You can add your preferred testing framework (e.g., Jest, Mocha) and load your configuration using the `.env.test` file.

## 🤝 Contribution Guidelines

We welcome contributions! To contribute:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Ensure code formatting and linting passes:
   ```bash
   npm run format
   npm run lint
   ```
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## ✉️ Contact

Author: **Srikanth Ambal Dhage**