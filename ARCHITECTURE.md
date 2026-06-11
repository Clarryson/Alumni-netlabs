# AlumniNetLabs - CCNA Zero-to-Hero Learning Platform
## Architecture Overview

This document outlines the frontend and backend architecture of the CCNA Zero-to-Hero Learning Platform.

## Frontend Section

The frontend is built using **Next.js 16.2.9** with **TypeScript** and **Tailwind CSS**, located in the `ccna-platform/` directory.

### Frontend Structure:
```
ccna-platform/
├── src/
│   ├── app/                 # Next.js App Router (pages and layouts)
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── [route]/         # Other routes (to be implemented)
│   ├── components/          # Reusable React components
│   │   ├── ui/              # UI components (buttons, forms, etc.)
│   │   ├── layout/          # Layout components (header, footer, sidebar)
│   │   └── modules/         # Module-specific components
│   ├── lib/                 # Utility functions and helpers
│   │   ├── api/             # API service functions
│   │   ├── auth/            # Authentication helpers
│   │   └── utils/           # General utilities
│   ├── styles/              # CSS and Tailwind configuration
│   │   ├── globals.css      # Global styles
│   │   └── tailwind/        # Tailwind customization
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets (images, icons, etc.)
├── prisma/                  # Backend: Prisma ORM configuration and schema
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── .env                     # Environment variables
```

### Frontend Responsibilities:
- User interface and experience
- Client-side state management
- API communication with backend
- Offline functionality (Service Worker, PWA)
- Responsive design for mobile and desktop
- Authentication UI (login, registration, profile)
- Curriculum navigation and display
- Interactive components (quizzes, labs, progress tracking)

## Backend Section

The backend consists of **PostgreSQL database** managed by **Prisma ORM**, with API routes built into the Next.js application.

### Backend Structure:
```
prisma/
├── schema.prisma            # Database schema definition
├── prisma.config.ts         # Prisma configuration
├── migrations/              # Database migration files
│   └── 20260611_init/       # Initial migration
│       └── migration.sql
├── generated/               # Generated Prisma Client
│   └── prisma/              # Prisma Client API
└── seed.ts                  # Database seed script (to be implemented)
```

### Backend Responsibilities:
- Data storage and retrieval
- User authentication (JWT, bcrypt)
- Curriculum data management
- Progress tracking (labs, quizzes, modules)
- API endpoints for frontend consumption
- Database migrations and seeding

### API Routes (Backend within Next.js):
```
ccna-platform/src/app/api/
├── auth/
│   ├── register/route.ts    # POST: User registration
│   ├── login/route.ts       # POST: User login
│   └── logout/route.ts      # POST: User logout
├── modules/
│   ├── route.ts             # GET: List all modules
│   └── [id]/route.ts        # GET: Get specific module
├── progress/
│   ├── lab/route.ts         # POST: Mark lab complete
│   └── dashboard/route.ts   # GET: Dashboard data
├── quiz/
│   ├── [moduleId]/route.ts  # GET: Get quiz questions
│   └── [moduleId]/submit/route.ts  # POST: Submit quiz answers
├── commands/                # CLI command reference
│   └── route.ts             # GET: Search CLI commands
├── pipeline/                # 14-week study pipeline
│   ├── route.ts             # GET: Get pipeline data
│   └── week/route.ts        # POST: Update week status
├── setup/                   # Setup wizard
│   ├── progress/route.ts    # GET: Get setup progress
│   └── step/route.ts        # POST: Mark setup step complete
├── user/                    # User profile
│   └── profile/route.ts     # GET: Get user profile
└── results/                 # Quiz results and analytics
    └── route.ts             # GET: Get quiz results
```

## Technology Stack

### Frontend:
- **Framework**: Next.js 16.2.9 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks, Context API
- **Offline**: Service Worker (next-pwa), IndexedDB/Fuse.js for CLI search
- **Charts**: Recharts for data visualization
- **Icons**: React Icons
- **Form Validation**: Zod

### Backend:
- **Database**: PostgreSQL (via Prisma Postgres)
- **ORM**: Prisma ORM (Type-safe database client)
- **Authentication**: JWT (JSON Web Tokens), bcrypt
- **API**: Next.js API Routes (RESTful)
- **Seed Data**: Curriculum data (modules, topics, labs, quizzes, analogies)

## Development Setup

### Prerequisites:
- Node.js 22.x or later
- npm 10.x or later
- Prisma Postgres (automatically started by `npx prisma dev`)

### Installation:
1. Clone the repository
2. Run `npm install` in the root directory
3. Run `npm install` in the `ccna-platform/` directory
4. Start the database: `npx prisma dev` (in background)
5. Run migrations: `npx prisma migrate dev`
6. Start the frontend: `npm run dev` (in `ccna-platform/`)

### Environment Variables:
See `.env.example` for required variables.

## Key Features

### Frontend Features:
- **Offline-First PWA**: Works completely offline after initial load
- **Responsive Design**: Mobile-first approach (320px to 1440px+)
- **Accessibility**: WCAG AA compliant, keyboard navigation, ARIA labels
- **Dark/Light Mode**: System preference aware with manual toggle
- **Progress Tracking**: Visual progress bars, streaks, XP system
- **Interactive Labs**: Lab checklists with persistence
- **Quiz Engine**: Timed quizzes with instant feedback
- **Analogy Library**: Zero-jargon analogies with micro-quizzes
- **CLI Reference**: Searchable command database with Fuse.js
- **Study Pipeline**: 14-week Kanban-style progress tracker
- **Portfolio Generator**: Auto-generated GitHub README based on progress

### Backend Features:
- **Relational Database**: Properly normalized schema for educational data
- **User Authentication**: Secure registration/login with JWT
- **Progress Persistence**: All user progress saved to database
- **Data Validation**: Type-safe queries with Prisma
- **API Rate Limiting**: Built-in protection (to be implemented)
- **Data Backup**: Easy database dump/restore via PostgreSQL tools
- **Scalable**: Serverless PostgreSQL via Neon (production ready)

## Data Model Overview

### Core Entities:
- **User**: Authentication, profile, progress tracking
- **Module**: CCNA curriculum modules (1-17)
- **Topic**: Sub-topics within each module
- **Lab**: Hands-on labs with objectives and CLI commands
- **QuizQuestion**: Assessment questions for each module
- **UserLabProgress**: Tracks which labs users have completed
- **UserQuizResult**: Stores quiz scores and answers
- **UserModuleProgress**: Tracks module completion status
- **UserPipelineWeek**: 14-week study plan tracking
- **SetupWizardProgress**: Tracks offline setup wizard completion

### Relationships:
- User 1:many ModuleProgress
- User 1:many LabProgress
- User 1:many QuizResults
- Module 1:many Topics
- Module 1:many Labs
- Module 1:many QuizQuestions
- Topic 1:many Labs

## Future Enhancements

### Phase 1: Core Platform (Complete)
- [x] Basic frontend structure
- [x] Authentication system
- [x] Database schema
- [x] Core API routes

### Phase 2: Content Implementation
- [ ] Populate curriculum data (17 modules, topics, labs)
- [ ] Add analogy library (10 analogies)
- [ ] Implement offline lab setup wizard
- [ ] Create CLI command reference database

### Phase 3: Interactive Features
- [ ] Quiz engine with explanations
- [ ] Progress tracking and dashboard
- [ ] Study pipeline visualization
- [ ] Lab checklist persistence

### Phase 4: Offline & PWA
- [ ] Service worker implementation
- [ ] Offline content caching
- [ ] Background sync for progress
- [ ] Installable PWA experience

### Phase 5: Portfolio & Analytics
- [ ] GitHub README generator
- [ ] Readiness assessments
- [ ] Weak area recommendations
- [ ] Export progress reports

## Contributing

Please read CONTRIBUTING.md for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the LICENSE file for details.