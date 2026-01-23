# TaskPilot - System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         TASKPILOT APPLICATION                        │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                              │
│                      (React 18 + Vite 5)                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  Dashboard   │  │    Tasks     │  │   Projects   │              │
│  │     Page     │  │     Page     │  │     Page     │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   Calendar   │  │  Analytics   │  │   Settings   │              │
│  │     Page     │  │     Page     │  │     Page     │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌──────────────────────────────────────────────────┐               │
│  │           Authentication (Login/Register)         │               │
│  └──────────────────────────────────────────────────┘               │
│                                                                       │
│  ┌──────────────────────────────────────────────────┐               │
│  │              React Context Providers              │               │
│  │  • AuthContext  • ThemeContext  • QueryClient    │               │
│  └──────────────────────────────────────────────────┘               │
│                                                                       │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            │ @supabase/supabase-js
                            │ (REST API + WebSocket)
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         SUPABASE LAYER                               │
│                    (Backend as a Service)                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    PostgreSQL Database                        │  │
│  │                                                               │  │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐            │  │
│  │  │ users  │  │ tasks  │  │projects│  │categories│           │  │
│  │  └────────┘  └────────┘  └────────┘  └────────┘            │  │
│  │                                                               │  │
│  │  ┌────────┐  ┌────────────┐                                 │  │
│  │  │subtasks│  │attachments │                                 │  │
│  │  └────────┘  └────────────┘                                 │  │
│  │                                                               │  │
│  │  Features:                                                    │  │
│  │  ✓ Row Level Security (RLS)                                 │  │
│  │  ✓ Automatic Triggers                                       │  │
│  │  ✓ Indexes for Performance                                  │  │
│  │  ✓ Foreign Key Constraints                                  │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    Supabase Auth                              │  │
│  │                                                               │  │
│  │  • Email/Password Authentication                             │  │
│  │  • OAuth Providers (Google, GitHub, etc.)                    │  │
│  │  • Magic Link Authentication                                 │  │
│  │  • JWT Token Management                                      │  │
│  │  • Session Handling                                          │  │
│  │  • Password Reset                                            │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                   Supabase Storage                            │  │
│  │                                                               │  │
│  │  • File Upload/Download                                      │  │
│  │  • Image Optimization                                        │  │
│  │  • Access Control (RLS)                                      │  │
│  │  • CDN Distribution                                          │  │
│  │                                                               │  │
│  │  Buckets:                                                     │  │
│  │  └─ task-attachments/                                        │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                  Supabase Realtime                            │  │
│  │                                                               │  │
│  │  • WebSocket Connections                                     │  │
│  │  • Live Database Changes                                     │  │
│  │  • Presence (Online Users)                                   │  │
│  │  • Broadcast Messages                                        │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    OPTIONAL: CUSTOM API LAYER                        │
│                      (Node.js + Express)                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Use Cases:                                                          │
│  • Complex Business Logic                                           │
│  • Third-party API Integration                                      │
│  • Custom Email Notifications                                       │
│  • Advanced Data Processing                                         │
│  • Scheduled Jobs/Cron Tasks                                        │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  Routes: /api/tasks, /api/projects, /api/analytics          │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

                          DATA FLOW DIAGRAM

┌──────────┐                                              ┌──────────┐
│          │  1. User Action (Create Task)                │          │
│  React   │─────────────────────────────────────────────▶│ Supabase │
│  Client  │                                              │   Auth   │
│          │  2. Verify JWT Token                         │          │
│          │◀─────────────────────────────────────────────│          │
└──────────┘                                              └──────────┘
     │                                                          │
     │                                                          │
     │  3. Insert Task (with user_id)                          │
     │                                                          │
     ▼                                                          ▼
┌──────────┐                                              ┌──────────┐
│          │  4. Check RLS Policy                         │          │
│ Supabase │◀─────────────────────────────────────────────│PostgreSQL│
│   API    │                                              │ Database │
│          │  5. Insert if authorized                     │          │
│          │─────────────────────────────────────────────▶│          │
└──────────┘                                              └──────────┘
     │                                                          │
     │                                                          │
     │  6. Return new task data                                │
     │                                                          │
     ▼                                                          ▼
┌──────────┐                                              ┌──────────┐
│          │  7. Update UI (React Query cache)            │          │
│  React   │◀─────────────────────────────────────────────│ Realtime │
│  Client  │                                              │ Updates  │
│          │  8. Broadcast to other clients               │          │
└──────────┘                                              └──────────┘

═══════════════════════════════════════════════════════════════════════

                        SECURITY ARCHITECTURE

┌─────────────────────────────────────────────────────────────────────┐
│                         SECURITY LAYERS                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Layer 1: Frontend Security                                          │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ • Environment Variables (VITE_*)                               │ │
│  │ • No sensitive keys in client code                            │ │
│  │ • HTTPS only in production                                    │ │
│  │ • XSS protection (React escaping)                             │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  Layer 2: Authentication                                             │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ • JWT tokens (short-lived)                                    │ │
│  │ • Refresh token rotation                                      │ │
│  │ • Secure password hashing (bcrypt)                            │ │
│  │ • Email verification                                          │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  Layer 3: Authorization (RLS)                                        │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ • Row Level Security policies                                 │ │
│  │ • User can only access their own data                         │ │
│  │ • Automatic user_id verification                              │ │
│  │ • Policy enforcement at database level                        │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  Layer 4: API Security                                               │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ • Rate limiting                                               │ │
│  │ • CORS configuration                                          │ │
│  │ • Helmet security headers                                     │ │
│  │ • Input validation (Zod)                                      │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

                      DEPLOYMENT ARCHITECTURE

┌─────────────────────────────────────────────────────────────────────┐
│                                                                       │
│  Frontend (Vercel)                  Backend (Supabase)               │
│  ┌──────────────────┐              ┌──────────────────┐            │
│  │                  │              │                  │            │
│  │  React App       │──────────────│  PostgreSQL DB   │            │
│  │  (Static Build)  │   HTTPS      │  + Auth          │            │
│  │                  │   REST/WS    │  + Storage       │            │
│  │  CDN Cached      │              │  + Realtime      │            │
│  │                  │              │                  │            │
│  └──────────────────┘              └──────────────────┘            │
│         │                                   │                        │
│         │                                   │                        │
│         ▼                                   ▼                        │
│  ┌──────────────────┐              ┌──────────────────┐            │
│  │  Global CDN      │              │  Multi-Region    │            │
│  │  Edge Locations  │              │  Database        │            │
│  └──────────────────┘              └──────────────────┘            │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

                        TECHNOLOGY STACK

Frontend:
  ⚛️  React 18.2+          - UI Library
  ⚡  Vite 5.x             - Build Tool
  🎨  Custom CSS           - Styling
  🔄  React Query          - Server State
  🛣️  React Router v6      - Routing
  📅  date-fns             - Date Handling
  🎭  Framer Motion        - Animations
  🎯  Lucide React         - Icons

Backend:
  🟢  Supabase             - BaaS Platform
  🐘  PostgreSQL 15+       - Database
  🔐  Supabase Auth        - Authentication
  📦  Supabase Storage     - File Storage
  🔄  Supabase Realtime    - Live Updates

Optional API:
  🟩  Node.js 18+          - Runtime
  🚂  Express.js 4.x       - Web Framework
  🔒  Helmet               - Security
  ⚡  CORS                 - Cross-Origin

DevOps:
  📦  npm/pnpm             - Package Manager
  🔧  ESLint + Prettier    - Code Quality
  🧪  Vitest               - Testing
  🚀  Vercel               - Deployment
  📊  GitHub Actions       - CI/CD

═══════════════════════════════════════════════════════════════════════
