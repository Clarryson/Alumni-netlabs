# Prisma Backend - CCNA Zero-to-Hero Learning Platform

This directory contains the backend database schema and configuration for the CCNA learning platform using Prisma ORM.

## Overview

The backend consists of:
- **PostgreSQL Database**: Hosted via Prisma Postgres (development) or Neon (production)
- **Prisma ORM**: Type-safe database client that generates a query builder from the schema
- **Database Schema**: Defines all tables and relationships for the learning platform
- **Migrations**: Version-controlled database schema changes
- **Seed Data**: Initial curriculum data (to be implemented)

## Files

### `schema.prisma`
The main database schema definition containing all models:
- User: Authentication and profile information
- Module: CCNA curriculum modules (1-17)
- Topic: Sub-topics within modules
- Lab: Hands-on networking labs
- UserLabProgress: Tracks completed labs per user
- QuizQuestion: Assessment questions
- UserQuizResult: Stores quiz scores and answers
- UserModuleProgress: Tracks module completion
- UserPipelineWeek: 14-week study plan tracking
- SetupWizardProgress: Offline setup wizard completion

### `prisma.config.ts`
Prisma configuration file that:
- Specifies the schema location
- Configures migration directories
- Sets up the database connection using environment variables

### `migrations/`
Contains SQL migration files that version-control database schema changes.
Each migration has a timestamp and descriptive name.

### `generated/`
Contains the automatically generated Prisma Client API.
**Do not edit files in this directory** - they are regenerated when the schema changes.

## Database Models

See `schema.prisma` for the complete model definitions with field types, relationships, and indexes.

## Development Commands

### Start Development Database
```bash
npx prisma dev
```
Starts a local Prisma Postgres instance for development.

### Apply Schema Changes
```bash
npx prisma migrate dev --name <migration-name>
```
Creates and applies a new migration based on schema changes.

### Generate Prisma Client
```bash
npx prisma generate
```
Generates the Prisma Client API from the schema (usually done automatically after migrations).

### View Database Studio
```bash
npx prisma studio
```
Opens a GUI to view and edit database data.

### Pull Existing Database Schema
```bash
npx prisma db pull
```
Introspects an existing database and generates a Prisma schema.

### Reset Database
```bash
npx prisma migrate reset
```
Deletes and recreates the database with latest schema (use with caution!).

## Environment Variables

The following environment variables are required (see `.env` file):

- `DATABASE_URL`: Connection string to PostgreSQL database
- (Other env vars are handled in the Next.js frontend)

## Type Safety

Prisma generates TypeScript types that match your database schema, providing:
- Autocomplete in IDEs
- Compile-time query validation
- Runtime type safety for database operations

Example usage:
```typescript
import { prisma } from '@/lib/prisma'

// Get all modules with their topics and labs
const modules = await prisma.module.findMany({
  include: {
    topics: {
      include: {
        labs: true
      }
    }
  }
})

// Create a new user
const user = await prisma.user.create({
  data: {
    email: 'student@example.com',
    displayName: 'John Doe',
    passwordHash: await bcrypt.hash('password123', 12)
  }
})
```

## Production Deployment

For production, the platform is designed to deploy to:
- **Vercel**: For the Next.js frontend
- **Neon**: For serverless PostgreSQL (free tier available)
- Environment variables are configured in the respective platforms

The `DATABASE_URL` will point to the Neon PostgreSQL instance in production.