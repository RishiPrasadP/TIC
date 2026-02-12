# TIC Monitoring Dashboard

A modern, production-ready full-stack project tracking dashboard for Techno Incubation Centre.

## 🚀 Features

- **Clean Modern UI** - Inspired by Vercel and Linear design
- **Real-time Dashboard** - Track projects with beautiful charts and statistics
- **Project Management** - Full CRUD operations for projects
- **Role-based Access** - Student, Mentor, and Admin roles
- **Responsive Design** - Works seamlessly on all devices

## 🛠️ Tech Stack

### Frontend

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Recharts (Data Visualization)
- Lucide React (Icons)
- Axios

### Backend

- Node.js
- Express
- MongoDB
- Mongoose

## 📦 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:
   - The `.env` file is already created with default values
   - Update `MONGODB_URI` if using a different MongoDB instance

4. Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🎯 Usage

1. **Login**: Select your role (Student/Mentor/Admin) and login
2. **Dashboard**: View project statistics and charts
3. **Projects**: Browse, search, and filter all projects
4. **Add Project**: Create new projects with detailed information

## 📊 Project Status Types

- **Planning** - Gray badge
- **Development** - Blue badge
- **Testing** - Yellow badge
- **Deployed** - Green badge
- **Completed** - Emerald badge

## 🎨 Design Features

- Soft blue primary color (#2563eb)
- Light gray background (#f8fafc)
- Smooth hover transitions
- Card elevation effects
- Animated progress bars
- Clean typography
- Proper spacing and padding

## 📝 API Endpoints

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project
- `PUT /api/projects/:id` - Update a project
- `DELETE /api/projects/:id` - Delete a project

## 🔧 Development

### Backend

```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend

```bash
cd frontend
npm run dev  # Runs Vite dev server
```

## 📱 Responsive Design

The dashboard is fully responsive and works on:

- Desktop (1920px and above)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (below 768px)

## 🎓 Made for

Techno Incubation Centre - Project Tracking & Monitoring

---

**Note**: This is a development setup. For production deployment, build the frontend (`npm run build`) and configure proper environment variables.
