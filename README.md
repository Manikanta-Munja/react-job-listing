# Job Listing Application

A modern job listing management application built with React, Vite, and Tailwind CSS. This application allows users to browse, add, edit, and delete job listings with a clean and intuitive user interface.

## Features

- 🏠 **Home Page**: Displays hero section, featured cards, and recent job listings
- 📋 **Browse Jobs**: View all available job listings in a grid layout
- ➕ **Add Jobs**: Create new job listings with a form
- ✏️ **Edit Jobs**: Update existing job listings
- 🗑️ **Delete Jobs**: Remove job listings
- 📄 **Job Details**: View detailed information about individual jobs
- 🔄 **Loading States**: Spinner components for better UX during data fetching
- 🔔 **Notifications**: Toast notifications for user feedback
- 🎨 **Modern UI**: Responsive design with Tailwind CSS

## Tech Stack

- **React 19** - UI library
- **Vite 7** - Build tool and dev server
- **React Router DOM 7** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **json-server** - Mock REST API backend
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **React Spinners** - Loading spinner components

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-course
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

The application requires two servers to run:

1. **Start the json-server** (mock API backend):
```bash
npm run server
```
This will start the json-server on port 5000, serving the job data from `src/jobs.json`.

2. **Start the development server** (in a new terminal):
```bash
npm run dev
```
This will start the Vite development server on port 3000.

3. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint to check code quality
- `npm run server` - Start the json-server API on port 5000

## Project Structure

```
react-course/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   ├── components/     # Reusable React components
│   │   ├── Card.jsx
│   │   ├── Hero.jsx
│   │   ├── HomeCards.jsx
│   │   ├── JobListing.jsx
│   │   ├── JobListings.jsx
│   │   ├── Navbar.jsx
│   │   ├── Spinner.jsx
│   │   └── ViewAllJobs.jsx
│   ├── layouts/        # Layout components
│   │   └── MainLayout.jsx
│   ├── pages/          # Page components
│   │   ├── HomePage.jsx
│   │   ├── JobsPage.jsx
│   │   ├── JobPage.jsx
│   │   ├── AddJobPage.jsx
│   │   ├── EditJobPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Application entry point
│   ├── index.css       # Global styles
│   └── jobs.json       # Mock data for json-server
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── package.json        # Project dependencies
```

## API Endpoints

The application uses json-server which provides RESTful API endpoints:

- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get a specific job
- `POST /api/jobs` - Create a new job
- `PUT /api/jobs/:id` - Update a job
- `DELETE /api/jobs/:id` - Delete a job

The Vite dev server proxies `/api` requests to the json-server running on port 5000.

## Development

- The application uses React Router's loader functions for data fetching
- Tailwind CSS is configured via the Vite plugin
- ESLint is configured for code quality
- The project uses modern React features including hooks and functional components

## License

This project is private and not licensed for public use.
