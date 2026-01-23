# Supabase Setup Guide for TaskPilot

This guide will walk you through setting up Supabase for the TaskPilot application.

## 📋 Prerequisites

- A Supabase account (sign up at [supabase.com](https://supabase.com))
- Node.js 18+ installed
- Git installed

## 🚀 Step 1: Create a Supabase Project

1. Go to [app.supabase.com](https://app.supabase.com)
2. Click **"New Project"**
3. Fill in the project details:
   - **Name**: TaskPilot
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to your users
   - **Pricing Plan**: Free tier is perfect for development
4. Click **"Create new project"**
5. Wait 2-3 minutes for your project to be provisioned

## 🔑 Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. You'll need these values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)
   - **service_role key** (starts with `eyJ...`) - ⚠️ Keep this secret!

## 🗄️ Step 3: Set Up the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **"New Query"**
3. Copy the entire contents of `server/database/schema.sql`
4. Paste it into the SQL editor
5. Click **"Run"** or press `Ctrl+Enter`
6. You should see: ✅ **Success. No rows returned**

This will create:
- All necessary tables (users, tasks, projects, categories, subtasks, attachments)
- Enums for task status and priority
- Indexes for better performance
- Row Level Security (RLS) policies
- Automatic triggers for updated_at timestamps
- Storage bucket for file attachments
- Auto-create user profile on signup

## 🔐 Step 4: Configure Authentication

1. Go to **Authentication** → **Providers**
2. Enable the authentication methods you want:
   - ✅ **Email** (enabled by default)
   - Optional: **Google**, **GitHub**, **Magic Link**, etc.

### Email Settings (Recommended)
1. Go to **Authentication** → **Email Templates**
2. Customize the email templates for:
   - Confirm signup
   - Reset password
   - Magic link

### URL Configuration
1. Go to **Authentication** → **URL Configuration**
2. Add your site URL:
   - Development: `http://localhost:5173`
   - Production: Your deployed URL
3. Add redirect URLs:
   - `http://localhost:5173/**`
   - Your production URL

## 📦 Step 5: Configure Storage

The schema already created a storage bucket called `task-attachments`.

1. Go to **Storage** in the Supabase dashboard
2. You should see the `task-attachments` bucket
3. The RLS policies are already set up to allow users to upload/view/delete their own files

## 🔧 Step 6: Configure Environment Variables

### For the Client (Frontend)

Create `client/.env` file:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### For the Server (Backend - Optional)

Create `server/.env` file:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

⚠️ **Important**: 
- Never commit `.env` files to Git
- Never expose the `service_role_key` to the frontend
- Use different projects for development and production

## 🧪 Step 7: Test the Connection

### Test from the Client

```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

// Test query
const { data, error } = await supabase.from('tasks').select('count')
console.log('Connection test:', { data, error })
```

### Test from the Server

```bash
cd server
npm install
npm run dev
```

Check the console for: ✅ **Supabase connected successfully**

## 📊 Step 8: Verify Database Tables

1. Go to **Table Editor** in Supabase dashboard
2. You should see all tables:
   - ✅ users
   - ✅ projects
   - ✅ categories
   - ✅ tasks
   - ✅ subtasks
   - ✅ attachments

## 🔒 Step 9: Test Row Level Security

RLS policies ensure users can only access their own data.

### Test User Signup

```javascript
const { data, error } = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'securepassword123'
})
```

This should automatically:
1. Create a user in `auth.users`
2. Trigger the `handle_new_user()` function
3. Create a profile in `public.users`

### Verify in Dashboard

1. Go to **Authentication** → **Users**
2. You should see your test user
3. Go to **Table Editor** → **users**
4. You should see the user profile created automatically

## 🎨 Step 10: Optional - Enable Realtime

For real-time updates (tasks updating live):

1. Go to **Database** → **Replication**
2. Enable replication for tables you want real-time updates:
   - ✅ tasks
   - ✅ subtasks
   - ✅ projects

## 📝 Common Issues & Solutions

### Issue: "relation does not exist"
**Solution**: Make sure you ran the entire `schema.sql` file in the SQL editor.

### Issue: "new row violates row-level security policy"
**Solution**: Make sure you're authenticated before trying to insert data.

### Issue: "JWT expired"
**Solution**: The session expired. Call `supabase.auth.refreshSession()`.

### Issue: Storage upload fails
**Solution**: Check that the storage bucket exists and RLS policies are set up.

## 🚀 Next Steps

1. ✅ Install dependencies in both client and server
2. ✅ Configure environment variables
3. ✅ Test authentication flow
4. ✅ Start building the UI components
5. ✅ Implement CRUD operations for tasks

## 📚 Useful Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [Realtime Subscriptions](https://supabase.com/docs/guides/realtime)

## 🆘 Need Help?

- [Supabase Discord](https://discord.supabase.com)
- [Supabase GitHub Discussions](https://github.com/supabase/supabase/discussions)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/supabase)

---

**Happy Building! 🎉**
