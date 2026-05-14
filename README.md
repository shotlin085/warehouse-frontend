# Warehouse Management Frontend (Angular)

Simple Angular frontend for the warehouse management system.

## Setup

### 1. Install Dependencies

```bash
cd warehouse-frontend
npm install
```

### 2. Start the Application

```bash
npm start
```

The frontend will run on `http://localhost:4200`

## Features

- ✅ Health check showing backend status
- ✅ Display all items from database
- ✅ Create new items
- ✅ Simple and clean UI with Bootstrap

## Environment Variables

Edit `.env` file:

```env
VITE_API_BASE_URL=http://localhost:7000
VITE_APP_NAME=Warehouse Management System
```

## Backend API

The frontend connects to the Go backend at `http://localhost:7000`

Make sure the backend is running before starting the frontend.

## Project Structure

```
warehouse-frontend/
├── src/
│   ├── app/
│   │   ├── app.component.ts    # Main component
│   │   └── app.module.ts       # Module configuration
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── package.json
├── tsconfig.json
└── .env
```

## How It Works

1. **Health Check**: Shows if backend and database are connected
2. **Items List**: Displays all items from the database
3. **Create Item**: Form to add new items to the database

## Simple and Basic! 🎓

This is a simple school project frontend with:
- Basic Angular components
- Bootstrap for styling
- Simple API calls to Go backend
- Health check with database status
