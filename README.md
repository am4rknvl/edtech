# EdTech Marketplace Backend

A NestJS-based backend API for an EdTech marketplace platform with authentication, teacher profiles, and Redis caching.

## Features

- **Authentication**: JWT-based auth with signup, signin, and protected routes
- **Teacher Profiles**: CRUD operations for teacher profiles with reputation scoring
- **Redis Caching**: Cached teacher listings for improved performance
- **PostgreSQL**: Prisma ORM with PostgreSQL database
- **Validation**: Input validation using class-validator
- **TypeScript**: Full TypeScript support with proper typing

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Language**: TypeScript

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- Redis server
- npm or yarn

## Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd edtech-marketplace-backend
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment setup**
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Update the `.env` file with your database and Redis credentials:
   \`\`\`env
   DATABASE_URL="postgresql://username:password@localhost:5432/edtech_marketplace?schema=public"
   REDIS_HOST=localhost
   REDIS_PORT=6379
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d
   PORT=3000
   \`\`\`

4. **Database setup**
   \`\`\`bash
   # Generate Prisma client
   npm run prisma:generate
   
   # Run database migrations
   npm run prisma:migrate
   
   # (Optional) Open Prisma Studio to view data
   npm run prisma:studio
   \`\`\`

5. **Start Redis server**
   \`\`\`bash
   # On macOS with Homebrew
   brew services start redis
   
   # On Ubuntu/Debian
   sudo systemctl start redis-server
   
   # Or run Redis in Docker
   docker run -d -p 6379:6379 redis:alpine
   \`\`\`

## Running the Application

\`\`\`bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
\`\`\`

The API will be available at `http://localhost:3000/api`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/signin` - Sign in user
- `GET /api/auth/me` - Get current user (protected)

### Teacher Profiles
- `POST /api/teachers` - Create teacher profile (protected, teachers only)
- `GET /api/teachers/me` - Get current user's teacher profile (protected)
- `GET /api/teachers` - List all teachers (cached for 30s)
- `PUT /api/teachers/me` - Update teacher profile (protected)

## Database Schema

### Users Table
- `id` - Unique identifier
- `email` - User email (unique)
- `password` - Hashed password
- `firstName` - User's first name
- `lastName` - User's last name
- `role` - User role (STUDENT, TEACHER, ADMIN)

### Teacher Profiles Table
- `id` - Unique identifier
- `userId` - Reference to user
- `bio` - Teacher biography
- `subjects` - Array of subjects taught
- `hourlyRate` - Hourly teaching rate
- `monthlyRate` - Monthly teaching rate
- `packageOffers` - JSON object for package deals
- `reputationScore` - Teacher reputation (0-5)
- `badges` - Array of achievement badges
- `reviewsCount` - Number of reviews received
- `visibilityBoost` - Premium visibility flag

## Example API Usage

### Sign Up
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "role": "TEACHER"
  }'
\`\`\`

### Create Teacher Profile
\`\`\`bash
curl -X POST http://localhost:3000/api/teachers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "bio": "Experienced math teacher with 10 years of experience",
    "subjects": ["Mathematics", "Physics"],
    "hourlyRate": 50.0,
    "monthlyRate": 1500.0,
    "packageOffers": {
      "basic": "10 hours for $450",
      "premium": "20 hours for $850"
    }
  }'
\`\`\`

### Get All Teachers
\`\`\`bash
curl http://localhost:3000/api/teachers
\`\`\`

## Development

### Database Migrations
\`\`\`bash
# Create new migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Deploy migrations to production
npm run prisma:deploy
\`\`\`

### Testing
\`\`\`bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run e2e tests
npm run test:e2e
\`\`\`

## Production Deployment

1. Set environment variables for production
2. Run database migrations: `npm run prisma:deploy`
3. Build the application: `npm run build`
4. Start the application: `npm run start:prod`

## Architecture

The application follows NestJS best practices with:

- **Modular structure** - Separate modules for auth, teachers, etc.
- **Dependency injection** - Services injected where needed
- **Guards** - JWT authentication guard for protected routes
- **DTOs** - Data transfer objects with validation
- **Prisma integration** - Type-safe database operations
- **Redis caching** - Performance optimization for frequently accessed data

## License

This project is licensed under the UNLICENSED License.
