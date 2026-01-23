# 🚀 Getting Started with TaskPilot

Welcome to TaskPilot! This guide will help you get the application up and running in minutes.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Detailed Setup](#detailed-setup)
4. [Running the Application](#running-the-application)
5. [Troubleshooting](#troubleshooting)
6. [Next Steps](#next-steps)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- ✅ **Node.js 18+** ([Download](https://nodejs.org/))
- ✅ **npm 9+** (comes with Node.js)
- ✅ **Git** ([Download](https://git-scm.com/))
- ✅ **A Supabase Account** ([Sign up](https://supabase.com))

### Verify Installation

```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
git --version   # Any recent version
```

---

## Quick Start

### 1. Create Supabase Project

1. Go to [app.supabase.com](https://app.supabase.com)
2. Click **"New Project"**
3. Fill in:
   - Name: `TaskPilot`
   - Database Password: (choose a strong password)
   - Region: (closest to you)
4. Click **"Create new project"**
5. Wait 2-3 minutes for provisioning

### 2. Set Up Database

1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New Query"**
3. Open `server/database/schema.sql` in your project
4. Copy the entire file content
5. Paste into SQL Editor
6. Click **"Run"** (or press Ctrl+Enter)
7. You should see: ✅ **Success. No rows returned**

### 3. Get API Keys

1. Go to **Settings** → **API** in Supabase
2. Copy these values:
   - **Project URL**
   - **anon/public key**

### 4. Configure Environment

Create `client/.env` file:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Install Dependencies

```bash
cd client
npm install
```

### 6. Start Development Server

```bash
npm run dev
```

🎉 **Done!** Open [http://localhost:5173](http://localhost:5173)

---

## Detailed Setup

### Step 1: Clone or Navigate to Project

```bash
# If you haven't cloned yet
git clone https://github.com/HiXaM94/TaskPilot.git
cd TaskPilot

# Or navigate to your existing project
cd "d:\FullStack Bootcamp\JavaScript\Projets\Taches Manager"
```

### Step 2: Supabase Project Setup

#### Create Project

1. **Sign in** to [Supabase](https://app.supabase.com)
2. **Create new project**:
   - Organization: Select or create one
   - Name: `TaskPilot` (or your preferred name)
   - Database Password: **Save this securely!**
   - Region: Choose closest to your users
   - Pricing Plan: Free tier is perfect for development

#### Configure Authentication

1. Go to **Authentication** → **Providers**
2. **Email** is enabled by default
3. Optional: Enable OAuth providers:
   - Google
   - GitHub
   - Others as needed

4. Go to **Authentication** → **URL Configuration**
5. Add Site URL: `http://localhost:5173`
6. Add Redirect URLs:
   - `http://localhost:5173/**`
   - `http://localhost:5173/auth/callback`

### Step 3: Database Schema Setup

#### Run the Schema

1. Open **SQL Editor** in Supabase
2. Create **New Query**
3. Copy content from `server/database/schema.sql`
4. Paste and **Run**

#### Verify Tables

1. Go to **Table Editor**
2. You should see:
   - ✅ users
   - ✅ projects
   - ✅ categories
   - ✅ tasks
   - ✅ subtasks
   - ✅ attachments

3. Go to **Storage**
4. You should see:
   - ✅ task-attachments bucket

### Step 4: Get Your API Credentials

1. Navigate to **Settings** → **API**
2. Copy the following:

```
Project URL: https://xxxxxxxxxxxxx.supabase.co
anon key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (keep secret!)
```

### Step 5: Environment Configuration

#### Client Environment

Create `client/.env`:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

⚠️ **Important**: 
- Replace `your-project-id` with your actual project ID
- Replace `your-anon-key-here` with your actual anon key
- Never commit `.env` files to Git
- Never share your service_role key

#### Server Environment (Optional)

If using the custom API server, create `server/.env`:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Step 6: Install Dependencies

#### Client Dependencies

```bash
cd client
npm install
```

This will install:
- React 18.2+
- Vite 5.x
- @supabase/supabase-js
- React Router
- React Query
- And more...

#### Server Dependencies (Optional)

```bash
cd server
npm install
```

This will install:
- Express
- Supabase client
- Security middleware
- And more...

---

## Running the Application

### Development Mode

#### Start Client Only

```bash
cd client
npm run dev
```

The app will be available at: **http://localhost:5173**

#### Start Client + Server (Optional)

Terminal 1 (Client):
```bash
cd client
npm run dev
```

Terminal 2 (Server):
```bash
cd server
npm run dev
```

- Client: **http://localhost:5173**
- Server: **http://localhost:5000**

### Production Build

```bash
cd client
npm run build
npm run preview
```

---

## Troubleshooting

### Common Issues

#### 1. "Missing Supabase environment variables"

**Problem**: Environment variables not loaded

**Solution**:
```bash
# Make sure .env file exists in client folder
cd client
ls .env  # Should exist

# Check file content
cat .env  # Should show your variables

# Restart dev server
npm run dev
```

#### 2. "relation does not exist" Database Error

**Problem**: Database schema not created

**Solution**:
1. Go to Supabase SQL Editor
2. Run the entire `server/database/schema.sql` file
3. Check Table Editor to verify tables exist

#### 3. "new row violates row-level security policy"

**Problem**: Not authenticated or RLS policy issue

**Solution**:
1. Make sure you're logged in
2. Verify RLS policies were created (check SQL editor)
3. Try signing out and back in

#### 4. Network Error / Connection Refused

**Problem**: Supabase URL incorrect or network issue

**Solution**:
```bash
# Verify your Supabase URL
echo $VITE_SUPABASE_URL  # Should show your URL

# Test connection
curl https://your-project.supabase.co/rest/v1/

# Check if Supabase is down
# Visit: https://status.supabase.com
```

#### 5. npm install fails

**Problem**: Network issues or package conflicts

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Or use alternative registry
npm install --registry=https://registry.npmjs.org/
```

#### 6. Port Already in Use

**Problem**: Port 5173 or 5000 already taken

**Solution**:
```bash
# Kill process on port (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or change port in vite.config.js
export default defineConfig({
  server: {
    port: 3000  // Use different port
  }
})
```

### Getting Help

If you're still stuck:

1. Check the [Supabase Documentation](https://supabase.com/docs)
2. Review `PROJECT_ARCHITECTURE.md`
3. Check `docs/SUPABASE_SETUP.md`
4. Open an issue on GitHub
5. Ask in Supabase Discord

---

## Next Steps

### 1. Test Authentication

1. Start the dev server
2. Navigate to the register page
3. Create a test account
4. Verify you can log in/out

### 2. Create Your First Task

1. Log in to the application
2. Click "Add Task"
3. Fill in task details
4. Save and verify it appears

### 3. Explore Features

- Create projects
- Add categories
- Set task priorities
- Add due dates
- Create subtasks

### 4. Customize the App

- Modify colors in `client/src/index.css`
- Add new components
- Customize the dashboard
- Add new features

### 5. Deploy to Production

See deployment guides:
- [Vercel Deployment](https://vercel.com/docs)
- [Supabase Production](https://supabase.com/docs/guides/platform)

---

## Development Workflow

### Recommended Order

1. ✅ Set up Supabase
2. ✅ Configure environment
3. ✅ Test authentication
4. 🔄 Build authentication UI
5. 🔄 Create task components
6. 🔄 Implement CRUD operations
7. 🔄 Add filtering/search
8. 🔄 Build dashboard
9. 🔄 Add advanced features
10. 🔄 Deploy to production

### Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format with Prettier

# Testing
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
```

---

## Resources

### Documentation
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Supabase Docs](https://supabase.com/docs)
- [React Router](https://reactrouter.com)

### Project Files
- `PROJECT_ARCHITECTURE.md` - Technical architecture
- `docs/SUPABASE_SETUP.md` - Detailed Supabase guide
- `docs/ARCHITECTURE_DIAGRAM.md` - System diagrams
- `PROJECT_SUMMARY.md` - Project overview

### Community
- [Supabase Discord](https://discord.supabase.com)
- [React Community](https://react.dev/community)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/supabase)

---

## 🎉 You're All Set!

You now have a fully configured TaskPilot development environment!

### What You Have:
- ✅ Modern React + Vite setup
- ✅ Supabase backend configured
- ✅ Premium design system
- ✅ Secure authentication
- ✅ Production-ready architecture

### Start Building:
```bash
cd client
npm run dev
```

**Happy coding! 🚀**

---

*Last updated: January 2026*
