# Publisher Hub API

A RESTful API built with NestJS, TypeScript, PostgreSQL, and Prisma for managing articles with user authentication.

## Features

- ✅ User authentication (Sign up / Login) with JWT
- ✅ Articles CRUD operations
- ✅ Article search functionality
- ✅ Pagination support
- ✅ Repository pattern for data access
- ✅ Comprehensive Swagger documentation
- ✅ Input validation with DTOs
- ✅ Error handling and exception filters
- ✅ Type-safe database queries with Prisma

## Tech Stack

- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (Passport)
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies
npm install

### 2. Environment Variables

Create a `.env` file in the `root` directory:

Update the `.env` file with your database credentials etc:
## Example:
PORT=4000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:password@localhost:5432/publisher_hub?schema=public"
JWT_SECRET="k9R2!vZp8@Lq5#tWf3$Xn6^Bc1*Gj0Q"
FRONTEND_URL="http://localhost:3000"


### 3. Database Setup
Create a database with name publisher_hub


### 4. Run Prisma Migrations
Generate Prisma Client and run migrations:
# Generate Prisma Client
npx prisma generate
# Run migrations
npx prisma migrate dev --name init


### 5. Start the Application
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod

The API will be available at `http://localhost:4000`

## API Documentation
Once the server is running, access the Swagger documentation at: **http://localhost:4000/api**


## Best Practices Implemented
- ✅ **Repository Pattern**: Separation of data access logic
- ✅ **DTOs with Validation**: Input validation using class-validator
- ✅ **Error Handling**: Global exception filters
- ✅ **Type Safety**: Full TypeScript support
- ✅ **Swagger Documentation**: Comprehensive API documentation
- ✅ **Modular Architecture**: Feature-based module structure
- ✅ **Security**: JWT authentication, password hashing with bcrypt
- ✅ **Scalability**: Clean, maintainable code structure
