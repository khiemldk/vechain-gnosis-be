# VeChain Gnosis Safe Backend

<p align="center">
  A robust backend API for VeChain Gnosis Safe transaction management, built with NestJS and TypeScript.
</p>

<p align="center">
  <a href="https://nodejs.org/" target="_blank">
    <img src="https://img.shields.io/badge/Node.js->=16.0.0-green.svg" alt="Node Version" />
  </a>
  <a href="https://www.typescriptlang.org/" target="_blank">
    <img src="https://img.shields.io/badge/TypeScript-5.8.3-blue.svg" alt="TypeScript Version" />
  </a>
  <a href="https://nestjs.com/" target="_blank">
    <img src="https://img.shields.io/badge/NestJS-11.1.2-red.svg" alt="NestJS Version" />
  </a>
  <a href="https://typeorm.io/" target="_blank">
    <img src="https://img.shields.io/badge/TypeORM-0.3.24-orange.svg" alt="TypeORM Version" />
  </a>
  <a href="https://www.postgresql.org/" target="_blank">
    <img src="https://img.shields.io/badge/PostgreSQL-16+-blue.svg" alt="PostgreSQL Version" />
  </a>
</p>

## 📋 Description

VeChain Gnosis Safe Backend is a production-ready API service designed to manage blockchain transactions for VeChain Gnosis Safe wallets. The application provides comprehensive transaction tracking, smart contract interaction logging, and secure wallet management capabilities.

### 🎯 Key Features

- **Transaction Management**: Complete CRUD operations for VeChain transactions
- **Smart Contract Integration**: Store and track contract interactions with detailed metadata
- **Wallet Address Tracking**: Monitor transactions across multiple wallet addresses
- **Function Call Logging**: Track specific smart contract function calls
- **Signature Verification**: Ensure transaction integrity with unique signature constraints
- **Pagination & Filtering**: Efficient data retrieval with advanced filtering options
- **Database Migrations**: Structured database schema management
- **Comprehensive Testing**: Unit and E2E tests for reliability
- **API Documentation**: Auto-generated OpenAPI/Swagger documentation

## 🏗️ Architecture

This project follows **Clean Architecture** and **Domain-Driven Design** principles:

```
src/
├── transactions/                # Core transaction domain
│   ├── domain/                 # Business entities
│   ├── dto/                    # Data transfer objects
│   ├── exceptions/             # Domain-specific exceptions
│   └── infrastructure/         # Data persistence layer
│       └── persistence/
│           └── relational/
│               ├── entities/   # Database entities
│               ├── mappers/    # Domain ↔ Entity mapping
│               └── repositories/ # Data access layer
├── database/                   # Database configuration
│   ├── migrations/             # Database schema changes
│   └── seeds/                  # Test data seeding
├── config/                     # Application configuration
└── utils/                      # Shared utilities
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (>= 16.0.0)
- **npm** (>= 8.0.0) or **pnpm** (recommended)
- **PostgreSQL** (>= 12)
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd vechain-gnosisafe
   ```

2. **Install dependencies**

   ```bash
   # Using pnpm (recommended)
   pnpm install

   # Using npm
   npm install
   ```

3. **Environment setup**

   ```bash
   cp env-example-relational .env
   ```

   Update `.env` with your database credentials:

   ```env
   DATABASE_TYPE=postgres
   DATABASE_HOST=localhost
   DATABASE_PORT=5432
   DATABASE_USERNAME=your_username
   DATABASE_PASSWORD=your_password
   DATABASE_NAME=vechain_gnosisafe
   ```

4. **Database setup**

   ```bash
   # Run migrations
   npm run migration:run

   # Seed sample data (optional)
   npm run seed:run:relational
   ```

5. **Start the application**

   ```bash
   # Development mode
   npm run start:dev

   # Production mode
   npm run start:prod
   ```

The API will be available at `http://localhost:3000`

### Quick Setup Script

Run the automated setup script:

```bash
chmod +x scripts/setup-transactions.sh
./scripts/setup-transactions.sh
```

## 📚 API Documentation

Once the application is running, you can access:

- **Swagger UI**: `http://localhost:3000/docs`
- **API Endpoints**: `http://localhost:3000/api/v1/`

### 🔗 Available Endpoints

| Method   | Endpoint                                    | Description                        |
| -------- | ------------------------------------------- | ---------------------------------- |
| `POST`   | `/api/v1/transactions`                      | Create a new transaction           |
| `GET`    | `/api/v1/transactions`                      | List transactions with pagination  |
| `GET`    | `/api/v1/transactions/:id`                  | Get transaction by ID              |
| `GET`    | `/api/v1/transactions/address/:address`     | Get transactions by wallet address |
| `GET`    | `/api/v1/transactions/signature/:signature` | Get transaction by signature       |
| `PATCH`  | `/api/v1/transactions/:id`                  | Update transaction                 |
| `DELETE` | `/api/v1/transactions/:id`                  | Delete transaction                 |

### 📝 Request Examples

**Create Transaction:**

```bash
curl -X POST http://localhost:3000/api/v1/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "signature": "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12",
    "address": "0xabcdef1234567890abcdef1234567890abcdef12",
    "contract": {
      "address": "0x9876543210fedcba9876543210fedcba98765432",
      "abi": [],
      "name": "TokenContract"
    },
    "functionName": "transfer"
  }'
```

**List Transactions with Filtering:**

```bash
curl "http://localhost:3000/api/v1/transactions?page=1&limit=10&address=0xabcdef1234567890abcdef1234567890abcdef12"
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## 🗄️ Database

### Migrations

```bash
# Generate new migration
npm run migration:generate -- src/database/migrations/MigrationName

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert

# Drop schema
npm run schema:drop
```

### Seeds

```bash
# Run seeds
npm run seed:run:relational
```

## 🔧 Development

### Code Quality

```bash
# Linting
npm run lint

# Auto-fix linting issues
npm run lint -- --fix

# Code formatting
npm run format
```

### Git Hooks

This project uses Husky for git hooks:

- **Pre-commit**: Runs linting and formatting
- **Commit-msg**: Validates commit message format (Conventional Commits)

## 🐳 Docker

### Development with Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# Build production image
npm run build
docker build -t vechain-gnosisafe .
```

### Production Deployment

```bash
# Using provided script
./scripts/dockerize.sh

# Manual deployment
docker run -p 3000:3000 \
  -e DATABASE_URL=your_database_url \
  vechain-gnosisafe
```

## 🛠️ Technology Stack

- **Runtime**: Node.js 22+
- **Framework**: NestJS 11.1.2
- **Language**: TypeScript 5.8.3
- **Database**: PostgreSQL with TypeORM 0.3.24
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest
- **Package Manager**: pnpm
- **Code Quality**: ESLint + Prettier
- **Git Hooks**: Husky + Commitlint

## 📁 Project Structure

```
├── src/
│   ├── app.module.ts           # Root application module
│   ├── main.ts                 # Application entry point
│   ├── config/                 # Configuration files
│   ├── database/               # Database setup & migrations
│   ├── transactions/           # Transaction domain module
│   ├── utils/                  # Shared utilities
│   └── home/                   # Basic health check module
├── test/                       # Test files
├── scripts/                    # Build & deployment scripts
├── docker-compose.yaml         # Development environment
├── Dockerfile                  # Production container
└── README.md                   # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test-related changes
- `chore:` Build process or auxiliary tool changes

## 👥 Support

- **Author**: GiapNguyen
- **Email**: giapnguyen086@gmail.com
- **GitHub**: [[https://github.com/binhgiap](https://github.com/binhgiap)]

---

<p align="center">
  Made with ❤️ for the VeChain ecosystem
</p>
