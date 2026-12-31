# Restaurant Management API

RESTful backend service for restaurant management built with **Node.js**, **Express 5**, **Sequelize**, and **PostgreSQL**, following **Clean Architecture** principles.

## Architecture

The codebase separates concerns across four layers under `src/`:

```text
src/
├── domain/          # Core business entities and repository interfaces
├── application/     # Use cases and DTOs
├── infrastructure/  # Sequelize database config and repository implementations
└── interfaces/      # HTTP layer (Express app, controllers, routes, middlewares)
```

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 5
- **ORM & Database**: Sequelize + PostgreSQL (`pg`)
- **Tooling**: dotenv, CORS, Nodemon

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/restaurants` | Create a new restaurant |
| `GET` | `/api/restaurants` | Retrieve all restaurants |
| `GET` | `/api/restaurants/:id` | Retrieve a restaurant by ID |
| `PUT` | `/api/restaurants/:id` | Update a restaurant by ID |
| `DELETE` | `/api/restaurants/:id` | Delete a restaurant by ID |

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL

### Installation

```bash
git clone https://github.com/SatyoTri/restaurant-management.git
cd restaurant-management
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_NAME=restaurant_db
DB_TEST_NAME=restaurant_test_db
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### Running the Server

```bash
# Development mode (syncs Sequelize models and watches files)
npm run dev

# Production mode
npm start
```
