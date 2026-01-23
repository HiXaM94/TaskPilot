# 🚀 TaskPilot - Modern Task Management Application

<div align="center">

![TaskPilot Logo](https://via.placeholder.com/150x150/6366f1/ffffff?text=TaskPilot)

**A sophisticated, full-featured task management application built with React, Vite, and Supabase**

[![React](https://img.shields.io/badge/React-18.2+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 📖 About

TaskPilot is a premium task management application designed to help individuals and teams organize, prioritize, and track their work efficiently. Built with modern web technologies and best practices, it offers a beautiful, responsive interface with powerful features.

### ✨ Why TaskPilot?

- 🎨 **Beautiful Design**: Modern, premium UI with dark/light themes
- ⚡ **Lightning Fast**: Built with Vite for instant hot module replacement
- 🔒 **Secure**: Row-level security with Supabase
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile
- 🔄 **Real-time**: Live updates across all devices
- 🎯 **Feature-Rich**: Everything you need to manage tasks effectively

---

## 🎯 Features

### Core Features
- ✅ **User Authentication** - Secure signup/login with email or OAuth
- ✅ **Task Management** - Create, edit, delete, and organize tasks
- ✅ **Projects & Categories** - Group tasks into projects and categories
- ✅ **Priority Levels** - Low, Medium, High, and Urgent priorities
- ✅ **Status Tracking** - To Do, In Progress, Review, Completed, Archived
- ✅ **Due Dates** - Set and track task deadlines
- ✅ **Search & Filter** - Find tasks quickly with powerful filters
- ✅ **Subtasks** - Break down complex tasks into smaller steps

### Advanced Features
- 📊 **Dashboard & Analytics** - Visualize your productivity
- 📅 **Calendar View** - See tasks in a calendar layout
- 🏷️ **Tags** - Organize tasks with custom tags
- 📎 **File Attachments** - Attach files to tasks
- ⏱️ **Time Tracking** - Track estimated vs actual time
- 🌓 **Dark/Light Mode** - Choose your preferred theme
- 🔔 **Notifications** - Get reminders for due tasks
- 📱 **PWA Support** - Install as a mobile app

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2+** - UI library
- **Vite 5.x** - Build tool and dev server
- **React Router v6** - Client-side routing
- **React Query** - Server state management
- **Framer Motion** - Animations
- **date-fns** - Date manipulation
- **Lucide React** - Icons

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Real-time subscriptions
  - Storage for file uploads
  - Row Level Security (RLS)

### DevOps
- **Git** - Version control
- **GitHub** - Code hosting
- **Vercel** - Frontend deployment
- **Supabase** - Backend hosting

---

## 📦 Installation

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- npm 9+ (comes with Node.js)
- A Supabase account ([Sign up](https://supabase.com))

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/HiXaM94/TaskPilot.git
   cd TaskPilot
   ```

2. **Set up Supabase**
   - Follow the [Supabase Setup Guide](docs/SUPABASE_SETUP.md)
   - Run the database schema from `server/database/schema.sql`
   - Get your API keys

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   ```

4. **Configure environment variables**
   
   Create `client/.env`:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173`

### Optional: Backend Server Setup

If you need custom API endpoints:

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your Supabase credentials
npm run dev
```

---

## 📁 Project Structure

```
TaskPilot/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   ├── utils/         # Utility functions
│   │   └── styles/        # Global styles
│   └── package.json
│
├── server/                # Optional backend server
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── routes/        # API routes
│   │   └── middleware/    # Express middleware
│   ├── database/          # Database schemas
│   └── package.json
│
├── docs/                  # Documentation
│   ├── SUPABASE_SETUP.md
│   └── API.md
│
├── PROJECT_ARCHITECTURE.md
└── README.md
```

---

## 📚 Documentation

- [Project Architecture](PROJECT_ARCHITECTURE.md) - Detailed technical architecture
- [Supabase Setup Guide](docs/SUPABASE_SETUP.md) - Step-by-step Supabase configuration
- [API Documentation](docs/API.md) - API endpoints and usage (coming soon)
- [Contributing Guide](CONTRIBUTING.md) - How to contribute (coming soon)

---

## 🎨 Screenshots

> Screenshots coming soon...

---

## 🚀 Deployment

### Deploy Frontend to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy!

### Supabase (Already Hosted)

Your Supabase project is already hosted and managed by Supabase.

---

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **HiXaM94** - *Initial work* - [GitHub](https://github.com/HiXaM94)

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The amazing UI library
- [Vite](https://vitejs.dev/) - Lightning-fast build tool
- [Supabase](https://supabase.com/) - Open-source Firebase alternative
- [Lucide](https://lucide.dev/) - Beautiful icon library
- All the open-source contributors who make projects like this possible

---

## 📧 Contact

Have questions or suggestions? Feel free to:

- Open an issue on GitHub
- Email: [your-email@example.com](mailto:your-email@example.com)
- Twitter: [@yourusername](https://twitter.com/yourusername)

---

## 🗺️ Roadmap

- [x] Basic task CRUD operations
- [x] User authentication
- [x] Projects and categories
- [ ] Dashboard with analytics
- [ ] Calendar view
- [ ] File attachments
- [ ] Real-time collaboration
- [ ] Mobile apps (React Native)
- [ ] Browser extensions
- [ ] AI-powered features

---

<div align="center">

**Built with ❤️ using React, Vite, and Supabase**

⭐ Star this repo if you find it helpful!

</div>
