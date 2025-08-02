# Overview

This is a retro-themed desktop simulator built as a pigeon-centric operating system interface. The application recreates a classic 90s desktop environment where users interact with various windows and applications, all themed around pigeon life and activities. It features a breadcrumb navigation system, pigeon mail, weather alerts, swarm coordination, and file management - all presented through a nostalgic Windows-like interface with draggable windows, a taskbar, and desktop icons.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React with TypeScript and follows a component-based architecture:

- **UI Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS with custom retro-themed CSS variables and classes
- **Component Library**: shadcn/ui components built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state and React hooks for local state

## Backend Architecture

The backend uses Express.js with TypeScript in a serverless-friendly structure:

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for REST API endpoints
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Data Storage**: In-memory storage with planned PostgreSQL migration
- **Session Management**: Built-in session handling with connect-pg-simple

## Data Storage Solutions

The application uses a hybrid storage approach:

- **Development**: In-memory storage using Maps for rapid prototyping
- **Production**: PostgreSQL with Neon database integration
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Shared TypeScript schema definitions between client and server
- **Migrations**: Drizzle Kit for database schema management

## Authentication and Authorization

Currently implements basic session-based authentication:

- **Session Storage**: PostgreSQL-backed sessions via connect-pg-simple
- **User Management**: Basic user creation and authentication
- **Security**: Prepared for implementation of proper authentication flows

## Key Architectural Components

### Window Management System
- Custom hook-based window manager for handling multiple draggable windows
- Z-index management for window focus and layering
- Persistent window state with position and size tracking

### Real-time Data Updates
- React Query with polling intervals for live data updates
- Optimistic updates for user interactions
- Background data synchronization

### Retro UI System
- Custom CSS variables for retro color schemes and theming
- Pixel-perfect recreation of classic desktop elements
- Responsive design patterns adapted for desktop metaphors

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL for production data storage
- **PostgreSQL**: Primary database engine with full SQL support

## UI and Styling Dependencies
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library with consistent design system
- **Lucide React**: Icon library for consistent iconography

## Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundling for production builds
- **PostCSS**: CSS processing with Autoprefixer

## Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation and schema parsing
- **date-fns**: Date manipulation and formatting utilities

## Development Environment
- **Replit Integration**: Special handling for Replit development environment
- **Hot Module Replacement**: Live development updates via Vite
- **Runtime Error Overlay**: Enhanced debugging experience

The architecture prioritizes developer experience with fast hot reloading, type safety throughout the stack, and modular component design that allows for easy feature additions and modifications.