# Food Delivery Application

## Overview

This is a full-stack food delivery application built with React, Express.js, and PostgreSQL. The system provides a complete e-commerce platform for food ordering with separate user and admin interfaces. Users can browse products by category, add items to cart, and place orders, while administrators can manage products, categories, orders, and promotional offers through a dedicated admin dashboard.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in SPA (Single Page Application) mode
- **Routing**: Wouter for client-side routing with protected admin routes
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent design
- **Form Handling**: React Hook Form with Zod validation schemas
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth with OpenID Connect for secure user authentication
- **Session Management**: Express sessions with PostgreSQL store
- **API Design**: RESTful API with role-based access control

### Database Design
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Core Tables**:
  - Users with role-based permissions (user/admin)
  - Categories for product organization
  - Products with pricing, discounts, and inventory
  - Orders and order items for transaction tracking
  - Offers for promotional campaigns
  - Sessions for authentication state

### Authentication & Authorization
- **Provider**: Replit Auth with OIDC (OpenID Connect) protocol
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Role-Based Access**: Admin routes protected with role verification
- **Security Features**: CSRF protection, secure cookies, and session management

### File Structure Organization
- **Monorepo Structure**: Shared schema and utilities between client/server
- **Client**: React application in `/client` directory
- **Server**: Express API in `/server` directory  
- **Shared**: Common TypeScript definitions and schemas in `/shared`
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect for database operations
- **@tanstack/react-query**: Powerful data synchronization and caching for React
- **wouter**: Minimalist React router for client-side navigation

### UI and Styling
- **@radix-ui/***: Comprehensive collection of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built components following design system principles
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library for consistent iconography

### Form and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Integration layer for external validation
- **zod**: TypeScript-first schema validation library

### Payment Processing
- **@stripe/stripe-js**: Stripe SDK for payment processing
- **@stripe/react-stripe-js**: React components for Stripe integration

### Authentication Infrastructure
- **openid-client**: OpenID Connect client implementation
- **passport**: Authentication middleware with strategy pattern
- **express-session**: Session middleware for Express applications
- **connect-pg-simple**: PostgreSQL session store adapter

### Development Tools
- **vite**: Next-generation frontend build tool
- **typescript**: Static type checking and enhanced developer experience
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **esbuild**: Fast JavaScript bundler for production builds