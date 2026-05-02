# Fitness Tracker API

## About

The Fitness Tracker API is a backend REST API designed to help users log and manage their personal fitness activities. In today's health-conscious world, tracking workouts consistently is one of the most effective ways to stay motivated, measure progress, and achieve fitness goals. However, many people struggle to maintain an organized record of their exercise routines — they either rely on paper notes that get lost, or use consumer apps that don't offer flexibility for custom workflows.

This API solves that problem by providing a structured, programmable backend that any frontend application, mobile app, or third-party tool can connect to. It allows users to be registered in the system, log individual workout sessions, and associate specific exercises with each session — capturing details like sets, reps, and weight lifted. Because exercises are shared resources (for example, "Bench Press" is defined once and can appear in any number of workouts), the system uses a many-to-many relationship to link workouts and exercises efficiently through a junction table.

The API follows REST conventions and the MVC (Model-View-Controller) architectural pattern, making it easy to read, extend, and maintain. All data is persisted in a MySQL relational database using Sequelize ORM, which abstracts raw SQL and allows models to be defined cleanly in JavaScript. Environment variables are used for all sensitive configuration, ensuring the application is secure and portable across different deployment environments.

This project was built as the final project for CPE 114 - Software Design at Mariano Marcos State University, College of Engineering, Department of Computer Engineering. It demonstrates the full backend development lifecycle: data modeling, RESTful API design, input validation, error handling, middleware architecture, and documentation.

---

## Tech Stack

| Technology | Version |
|---|---|
| Node.js | 20.x |
| Express.js | 4.x |
| Sequelize ORM | 6.x |
| MySQL | 8.x |
| mysql2 | 3.x |
| dotenv | 16.x |

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/fitness-tracker-api.git
cd fitness-tracker-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Open `.env` and fill in your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=fitness_tracker
PORT=3000
```

### 4. Create the database
In MySQL Workbench or your MySQL terminal, run:
```sql
CREATE DATABASE fitness_tracker;
```

### 5. Start the server
```bash
npm start
```
Sequelize will automatically create all tables on startup. You should see:
```
Database synced.
Server running on port 3000
```

---

## Database Schema

### Table: `users`
| Column | Type | Constraints |
|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTO INCREMENT |
| name | STRING | NOT NULL |
| email | STRING | NOT NULL, UNIQUE |
| age | INTEGER | nullable |
| createdAt | DATETIME | auto |
| updatedAt | DATETIME | auto |

### Table: `workouts`
| Column | Type | Constraints |
|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTO INCREMENT |
| title | STRING | NOT NULL |
| date | DATEONLY | NOT NULL |
| durationMinutes | INTEGER | NOT NULL |
| notes | TEXT | nullable |
| userId | INTEGER | FOREIGN KEY → users.id |
| createdAt | DATETIME | auto |
| updatedAt | DATETIME | auto |

### Table: `exercises`
| Column | Type | Constraints |
|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTO INCREMENT |
| name | STRING | NOT NULL |
| muscleGroup | STRING | NOT NULL |
| description | TEXT | nullable |
| createdAt | DATETIME | auto |
| updatedAt | DATETIME | auto |

### Table: `workout_exercises` (Junction)
| Column | Type | Constraints |
|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTO INCREMENT |
| workoutId | INTEGER | FOREIGN KEY → workouts.id |
| exerciseId | INTEGER | FOREIGN KEY → exercises.id |
| sets | INTEGER | nullable |
| reps | INTEGER | nullable |
| weightKg | FLOAT | nullable |

---

## ER Diagram

```
users
 ┌──────────────┐
 │ id (PK)      │
 │ name         │
 │ email        │
 │ age          │
 └──────┬───────┘
        │ 1
        │ hasMany
        │ N
 ┌──────▼───────┐         workout_exercises        ┌──────────────┐
 │ workouts     │  N ──────────────────────── N    │ exercises    │
 │ id (PK)      │         ┌────────────────┐       │ id (PK)      │
 │ title        │         │ workoutId (FK) │       │ name         │
 │ date         │         │ exerciseId (FK)│       │ muscleGroup  │
 │ durationMins │         │ sets           │       │ description  │
 │ notes        │         │ reps           │       └──────────────┘
 │ userId (FK)  │         │ weightKg       │
 └──────────────┘         └────────────────┘
```

---

## API Reference

### Users

| Method | Path | Body | Description |
|---|---|---|---|
| GET | /api/users | — | Get all users |
| GET | /api/users/:id | — | Get user by ID (includes workouts) |
| POST | /api/users | `{ name, email, age? }` | Create a user |
| PUT | /api/users/:id | any user fields | Update a user |
| DELETE | /api/users/:id | — | Delete a user |

**POST /api/users example request:**
```json
{ "name": "Juan dela Cruz", "email": "juan@example.com", "age": 22 }
```
**Response (201):**
```json
{ "id": 1, "name": "Juan dela Cruz", "email": "juan@example.com", "age": 22 }
```

---

### Workouts

| Method | Path | Body | Description |
|---|---|---|---|
| GET | /api/workouts | — | Get all workouts (includes user) |
| GET | /api/workouts/:id | — | Get workout by ID (includes user + exercises) |
| POST | /api/workouts | `{ title, date, durationMinutes, userId, notes? }` | Create a workout |
| PUT | /api/workouts/:id | any workout fields | Update a workout |
| DELETE | /api/workouts/:id | — | Delete a workout |
| POST | /api/workouts/:id/exercises/:exerciseId | `{ sets?, reps?, weightKg? }` | Add exercise to workout |
| DELETE | /api/workouts/:id/exercises/:exerciseId | — | Remove exercise from workout |

---

### Exercises

| Method | Path | Body | Description |
|---|---|---|---|
| GET | /api/exercises | — | Get all exercises |
| GET | /api/exercises/:id | — | Get exercise by ID (includes workouts) |
| POST | /api/exercises | `{ name, muscleGroup, description? }` | Create an exercise |
| PUT | /api/exercises/:id | any exercise fields | Update an exercise |
| DELETE | /api/exercises/:id | — | Delete an exercise |

---

## Error Responses

| Status Code | When it occurs | Example Response |
|---|---|---|
| 400 | Missing required fields on POST | `{ "error": "name and email are required." }` |
| 400 | Duplicate unique value | `{ "error": "Email already in use." }` |
| 404 | Record not found | `{ "error": "User not found." }` |
| 404 | Undefined route | `{ "error": "Route GET /api/foo not found." }` |
| 500 | Unexpected server error | `{ "error": "An unexpected server error occurred." }` |
