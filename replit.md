# BrainBoost - Brain Training Game Platform

## Overview

BrainBoost is a comprehensive brain training platform featuring multiple cognitive games designed to enhance memory, pattern recognition, and mental agility. The application includes four distinct game types: Memory Match, Simon Says, Pattern Recognition, and Number Sequence. Players can track their progress, view statistics, earn achievements, and participate in daily challenges to improve their cognitive abilities over time.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React and TypeScript, utilizing a modern component-based architecture with functional components and hooks. The UI leverages shadcn/ui components built on Radix UI primitives for accessibility and consistency. Styling is handled through Tailwind CSS with custom CSS variables for theming support. The application uses Wouter for client-side routing and TanStack Query for state management and API caching.

### Backend Architecture
The backend follows a RESTful API design using Express.js with TypeScript. The server implements middleware for request logging, JSON parsing, and error handling. Routes are organized in a modular structure with clear separation between API endpoints for scores, challenges, and achievements. The storage layer uses an abstraction pattern with both in-memory and database implementations.

### Data Storage Solutions
The application uses Drizzle ORM with PostgreSQL for production data persistence. The database schema includes tables for users, game scores, daily challenges, and achievements. For development and testing, an in-memory storage implementation provides the same interface without requiring database setup. Neon Database serverless PostgreSQL is used as the cloud database provider.

### State Management
Client-side state is managed through a combination of React hooks and TanStack Query. Game state is handled locally within components using custom hooks like useGameTimer and useGameStorage. Global application state for user data and statistics is cached through TanStack Query with proper invalidation strategies.

### Game Engine Architecture
Each game type implements a consistent interface with common patterns for scoring, timing, and progress tracking. Game components are self-contained with their own state management and event handling. The architecture supports extensibility for adding new game types while maintaining consistency in user experience and data tracking.

### Authentication and Authorization
The current implementation uses a simple session-based approach with user identification. The system is designed to easily accommodate more robust authentication mechanisms like JWT tokens or OAuth providers in the future.

## External Dependencies

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit for schema definition and queries
- **@neondatabase/serverless**: Serverless PostgreSQL client for Neon Database
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Frontend Framework and UI
- **React**: Core frontend framework with TypeScript support
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **@tanstack/react-query**: Data fetching and caching library
- **wouter**: Lightweight client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for component styling

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Form Handling and Validation
- **react-hook-form**: Performant forms library
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod schemas

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings
- **nanoid**: URL-safe unique string ID generator
- **embla-carousel-react**: Touch-friendly carousel component

### Development Environment
- **@replit/vite-plugin-***: Replit-specific development tools and error handling
- **tsx**: TypeScript execution environment for development server