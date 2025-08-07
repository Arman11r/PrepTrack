# replit.md

## Overview

This is a full-stack task management application built specifically for placement preparation tracking. It's designed as a 40-day study plan tracker with category-based task organization, daily progress monitoring, and streak tracking. The application follows a modern monorepo structure with a React frontend and Express.js backend, featuring a clean dashboard interface for managing study tasks across different computer science subjects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives via shadcn/ui for accessibility and consistency
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture  
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for fast bundling

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (via Neon Database serverless)
- **Validation**: Zod schemas for type-safe data validation
- **Storage Abstraction**: Interface-based storage layer with in-memory implementation for development

### Database Schema
- **Tasks Table**: Stores individual study tasks with category, completion status, dates, and notes
- **Categories Table**: Manages subject categories with progress tracking
- **Progress Table**: Daily progress snapshots with streak calculations

### Development Workflow
- **Monorepo Structure**: Shared schema and types between client/server
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **Type Safety**: End-to-end TypeScript with shared interfaces
- **Database Migrations**: Drizzle Kit for schema management

### Key Features
- **Category-based Organization**: 9 predefined CS subjects (OS, DBMS, Networks, OOPs, DSA, React, SQL, Node.js, System Design)
- **Progress Tracking**: Circular progress indicators and category-wise completion rates
- **Daily Planning**: Date-based task filtering and navigation
- **Streak System**: Consecutive day completion tracking
- **Search and Filtering**: Task filtering by category, status, and search terms

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection for production database
- **drizzle-orm**: Type-safe ORM with PostgreSQL support
- **@tanstack/react-query**: Server state management and caching
- **express**: Web framework for REST API endpoints

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Icon library

### Development Tools
- **vite**: Fast build tool and dev server
- **tsx**: TypeScript execution for Node.js
- **esbuild**: JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development plugins

### Validation and Forms
- **zod**: TypeScript-first schema validation
- **react-hook-form**: Performant form library
- **@hookform/resolvers**: Zod integration for form validation

### Utilities
- **date-fns**: Date manipulation and formatting
- **wouter**: Minimalist React router
- **clsx** & **tailwind-merge**: Conditional className utilities