# Health & Fitness Tracking with Gamification Elements

A full-stack web application that transforms your health and fitness journey into an engaging, game-like experience. Track daily activities, earn points and badges, complete challenges, climb leaderboards, and maintain streaks — all while monitoring your health metrics with rich analytics.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Gamification System](#gamification-system)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Application Pages](#application-pages)
- [Security Features](#security-features)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**Health & Fitness Tracking with Gamification** is designed to solve one of the biggest challenges in personal fitness: **staying motivated**. Traditional fitness apps display numbers, but this application turns your health journey into an interactive game. Every step you walk, every calorie you burn, every workout you complete earns you rewards.

The application combines a **React + Vite** frontend with a **Node.js + Express** backend connected to a **MongoDB Atlas** cloud database. It features JWT-based authentication, a sophisticated points engine, badge unlocking, daily challenges, streak tracking, and competitive leaderboards.

---

## Features

### User Management
- Secure registration and login with email and password
- JWT-based authentication with 7-day token expiration
- User profile management (age, weight, height, fitness goal)
- Password reset via secure email token flow
- Goals: Lose Weight, Gain Muscle, Maintain, General Fitness

### Activity Tracking
- Log daily activities: steps, distance (km), exercise time (minutes), calories burned
- Support for multiple activity entries per day
- View, edit, and delete past activity logs
- Filter activities by date range
- Get today's activity summary at a glance

### Dashboard
- At-a-glance summary of daily stats
- Current level and progress toward next level
- Active daily challenges with progress
- Recent badges earned
- Current streak indicator
- Quick-access navigation to all features

### Analytics & Statistics
- Interactive charts powered by Chart.js
  - Steps count over time
  - Calories burned trend
  - Distance covered
  - Exercise duration
  - BMI tracking
- Weekly and monthly aggregations
- Trend analysis (improving / declining / stable)
- Personal records and milestones

### Leaderboards
- **Overall** leaderboard — all-time total points
- **Weekly** leaderboard — current week performance
- **Monthly** leaderboard — current month performance
- Multiple categories: Points, Steps, Calories, Distance
- See your current rank among all users

---

## Gamification System

This is the heart of the application. Every interaction rewards the user, creating a positive feedback loop that encourages consistent engagement.

### Points System

Points are calculated automatically when you log an activity:

| Activity Metric      | Points Formula              | Daily Cap |
|----------------------|-----------------------------|-----------|
| Steps                | 1 point per 100 steps       | 100 pts   |
| Distance             | 10 points per km            | 50 pts    |
| Exercise Time        | 2 points per minute         | 60 pts    |
| Calories Burned      | 1 point per 10 calories     | 50 pts    |
| 2+ Activity Types    | +10 bonus points            | —         |
| All 4 Activity Types | +10 extra bonus points      | —         |
| Streak Bonus         | +10 pts per consecutive day | 50 pts    |

**Max daily points possible: 320+** (excluding streak milestones)

### Level Progression

Accumulate lifetime points to level up:

| Level | Title              | Points Required |
|-------|--------------------|-----------------|
| 1     | Beginner           | 0               |
| 2     | Active             | 101             |
| 3     | Fitness Enthusiast | 501             |
| 4     | Athlete            | 1,501           |
| 5     | Champion           | 3,001           |
| 6     | Elite              | 5,001           |

A visual progress bar shows how close you are to the next level at all times.

### Badge System

Badges are awarded automatically when you reach specific milestones. There are three badge categories:

**Activity Badges** — Based on daily activity values (steps, distance, calories, exercise time)

**Streak Badges** — Rewarded for consecutive days of activity logging

**Milestone Badges** — Awarded for total cumulative achievements (total activities logged, total points earned)

Each badge grants bonus points when first earned, further accelerating your progression.

### Daily Challenges

Every day, the system generates personalized challenges based on your last 7 days of activity:

- Default targets: 5,000 steps, 300 calories, 3.0 km distance, 30 minutes exercise
- Targets scale intelligently with your recent performance
- **50 bonus points** for each challenge completed
- Challenges reset daily at midnight

### Streak Tracking

Maintain a daily activity streak to earn escalating bonuses:

| Streak Milestone | Bonus Points |
|------------------|--------------|
| 7 days           | 50 pts       |
| 14 days          | 100 pts      |
| 30 days          | 200 pts      |
| 60 days          | 300 pts      |
| 100 days         | 500 pts      |

Miss a day and the streak resets — creating a powerful daily habit incentive.

---

## Tech Stack

### Backend

| Technology         | Version | Purpose                       |
|--------------------|---------|-------------------------------|
| Node.js            | 18+     | Runtime environment           |
| Express.js         | 4.18.2  | Web framework                 |
| MongoDB (Atlas)    | Cloud   | NoSQL database                |
| Mongoose           | 7.0.0   | MongoDB ODM                   |
| JSON Web Token     | 9.0.3   | Authentication tokens         |
| bcryptjs           | 2.4.3   | Password hashing              |
| express-validator  | 7.0.1   | Input validation              |
| cors               | 2.8.5   | Cross-origin resource sharing |
| express-rate-limit | Latest  | API rate limiting             |
| dotenv             | 16.0.3  | Environment configuration     |
| nodemon            | Dev     | Auto-reload in development    |

### Frontend

| Technology      | Version | Purpose                        |
|-----------------|---------|--------------------------------|
| React           | 18.2.0  | UI library                     |
| Vite            | 4.3.0   | Build tool & dev server        |
| React Router DOM| 6.8.0   | Client-side routing            |
| Axios           | 1.3.0   | HTTP client                    |
| Chart.js        | 4.2.0   | Data visualization             |
| react-chartjs-2 | 5.2.0   | React wrapper for Chart.js     |
| Tailwind CSS    | 3.2.0   | Utility-first CSS framework    |
| PostCSS         | Latest  | CSS processing                 |

---

## Project Structure

```
Health-and-Fitness-Tracking-with-Gamification/
│
├── backend/
│   ├── config/
│   │   └── database.js              # MongoDB Atlas connection
│   │
│   ├── controllers/
│   │   ├── activity.controller.js   # Activity CRUD & stats
│   │   ├── auth.controller.js       # Register, login, password reset
│   │   ├── challenge.controller.js  # Daily challenge management
│   │   ├── gamification.controller.js  # Points, badges, levels
│   │   ├── leaderboard.controller.js   # Rankings
│   │   └── user.controller.js       # Profile management
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js        # JWT verification
│   │   ├── errorHandler.middleware.js
│   │   ├── rateLimiter.middleware.js # 100 req/15 min
│   │   └── validation.middleware.js  # Request validation
│   │
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   ├── Activity.js              # Activity logging schema
│   │   ├── Badge.js                 # Badge definitions
│   │   ├── Challenge.js             # Daily challenges
│   │   ├── Level.js                 # Level definitions
│   │   └── Leaderboard.js           # Cached leaderboard data
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── activity.routes.js
│   │   ├── gamification.routes.js
│   │   ├── challenge.routes.js
│   │   └── leaderboard.routes.js
│   │
│   ├── services/
│   │   ├── badge.service.js         # Badge awarding logic
│   │   ├── challenge.service.js     # Challenge evaluation
│   │   ├── leaderboard.service.js   # Ranking calculations
│   │   ├── level.service.js         # Level progression
│   │   └── points.service.js        # Points calculation engine
│   │
│   ├── utils/
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── scripts/
│   │   ├── createTestUser.js
│   │   ├── fixActivityIndex.js
│   │   └── initializeBadges.js
│   ├── server.js                    # Express app entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── challenges/
│   │   │   │   └── ChallengeCard.jsx
│   │   │   ├── charts/
│   │   │   │   ├── BMITrackingChart.jsx
│   │   │   │   ├── CaloriesChart.jsx
│   │   │   │   ├── ComparisonChart.jsx
│   │   │   │   ├── DistanceChart.jsx
│   │   │   │   ├── ExerciseTimeChart.jsx
│   │   │   │   └── StepsChart.jsx
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── CalorieCalculator.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Confetti.jsx
│   │   │   │   ├── ErrorBoundary.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Layout.jsx
│   │   │   │   ├── Loading.jsx
│   │   │   │   ├── PasswordStrength.jsx
│   │   │   │   ├── Toast.jsx
│   │   │   │   └── ToastContainer.jsx
│   │   │   ├── gamification/
│   │   │   │   ├── BadgeCard.jsx
│   │   │   │   ├── LevelProgress.jsx
│   │   │   │   └── PointsDisplay.jsx
│   │   │   └── statistics/
│   │   │       └── TrendAnalysis.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      # JWT token state & management
│   │   │   └── ToastContext.jsx     # Toast notification system
│   │   │
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx      # Public home page
│   │   │   ├── AboutUs.jsx          # About page
│   │   │   ├── Login.jsx            # Authentication
│   │   │   ├── Register.jsx         # New user registration
│   │   │   ├── Dashboard.jsx        # Main user dashboard
│   │   │   ├── ActivityEntry.jsx    # Log activities
│   │   │   ├── Statistics.jsx       # Analytics & charts
│   │   │   ├── Profile.jsx          # User profile settings
│   │   │   ├── Badges.jsx           # Badge showcase
│   │   │   └── Leaderboard.jsx      # Rankings view
│   │   │
│   │   ├── services/
│   │   │   ├── api.js               # Axios instance + interceptors
│   │   │   ├── auth.service.js
│   │   │   ├── activity.service.js
│   │   │   ├── user.service.js
│   │   │   ├── gamification.service.js
│   │   │   ├── challenge.service.js
│   │   │   └── leaderboard.service.js
│   │   │
│   │   ├── utils/
│   │   │   ├── activityTemplates.js
│   │   │   ├── constants.js
│   │   │   └── helpers.js
│   │   ├── App.jsx                  # Route definitions
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB Atlas** account (free tier works)
- **Git**

### Backend Setup

1. **Clone the repository**

```bash
git clone https://github.com/hassan1032/Health-and-Fitness-Tracking-with-Gamification.git
cd Health-and-Fitness-Tracking-with-Gamification
```

2. **Navigate to the backend directory**

```bash
cd backend
```

3. **Install dependencies**

```bash
npm install
```

4. **Create a `.env` file** in the `backend/` directory (see [Environment Variables](#environment-variables) below)

5. **Seed the database** (first time only — populates levels and badges)

```bash
node scripts/initializeBadges.js
```

6. **Start the backend server**

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The backend will run on `http://localhost:5000`

---

### Frontend Setup

1. **Navigate to the frontend directory**

```bash
cd frontend
```

2. **Install dependencies**

```bash
npm install
```

3. **Create a `.env` file** in the `frontend/` directory

```env
VITE_API_URL=http://localhost:5000/api
```

4. **Start the development server**

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

5. **Build for production**

```bash
npm run build
```

---

### Environment Variables

#### Backend (`backend/.env`)

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/health-fitness?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

#### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

All protected routes require the header:
```
Authorization: Bearer <your_jwt_token>
```

### Authentication Endpoints

| Method | Endpoint                | Auth Required | Description             |
|--------|-------------------------|---------------|-------------------------|
| POST   | `/auth/register`        | No            | Register a new user     |
| POST   | `/auth/login`           | No            | Login and receive JWT   |
| POST   | `/auth/logout`          | Yes           | Logout user             |
| GET    | `/auth/me`              | Yes           | Get current user info   |
| POST   | `/auth/forgot-password` | No            | Request password reset  |
| POST   | `/auth/reset-password`  | No            | Complete password reset |

### User Endpoints

| Method | Endpoint          | Auth Required | Description          |
|--------|-------------------|---------------|----------------------|
| GET    | `/users/profile`  | Yes           | Get user profile     |
| PUT    | `/users/profile`  | Yes           | Update profile       |
| GET    | `/users/stats`    | Yes           | Get user statistics  |

### Activity Endpoints

| Method | Endpoint              | Auth Required | Description                   |
|--------|-----------------------|---------------|-------------------------------|
| POST   | `/activities`         | Yes           | Log a new activity            |
| GET    | `/activities`         | Yes           | Get activities (with filters) |
| GET    | `/activities/today`   | Yes           | Get today's activities        |
| GET    | `/activities/stats`   | Yes           | Get activity statistics       |
| PUT    | `/activities/:id`     | Yes           | Update an activity            |
| DELETE | `/activities/:id`     | Yes           | Delete an activity            |

### Gamification Endpoints

| Method | Endpoint                          | Auth Required | Description                 |
|--------|-----------------------------------|---------------|-----------------------------|
| GET    | `/gamification/points`            | Yes           | Get points & level progress |
| GET    | `/gamification/badges`            | Yes           | Get earned badges           |
| GET    | `/gamification/available-badges`  | Yes           | Get all badges with status  |
| GET    | `/gamification/level`             | Yes           | Get level information       |

### Challenge Endpoints

| Method | Endpoint                     | Auth Required | Description                     |
|--------|------------------------------|---------------|---------------------------------|
| GET    | `/challenges/active`         | Yes           | Get active daily challenges     |
| POST   | `/challenges/create-default` | Yes           | Create default daily challenges |
| POST   | `/challenges/check`          | Yes           | Check challenge completion      |

### Leaderboard Endpoints

| Method | Endpoint                | Auth Required | Description                |
|--------|-------------------------|---------------|----------------------------|
| GET    | `/leaderboard/overall`  | Yes           | Get all-time leaderboard   |
| GET    | `/leaderboard/weekly`   | Yes           | Get this week's leaderboard|
| GET    | `/leaderboard/monthly`  | Yes           | Get this month's leaderboard|
| GET    | `/leaderboard/my-rank`  | Yes           | Get your current rank      |

### Health Check

| Method | Endpoint    | Description         |
|--------|-------------|---------------------|
| GET    | `/health`   | Server status check |

---

### Example: Log an Activity

**Request:**
```bash
POST /api/activities
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "steps": 8500,
  "distance": 6.2,
  "exerciseTime": 45,
  "calories": 420
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "activity": {
      "_id": "64abc123...",
      "userId": "64xyz789...",
      "steps": 8500,
      "distance": 6.2,
      "exerciseTime": 45,
      "calories": 420,
      "pointsEarned": 187,
      "date": "2026-06-28T00:00:00.000Z"
    },
    "pointsEarned": 187,
    "newBadges": [],
    "updatedUser": {
      "totalPoints": 1250,
      "currentLevel": 3,
      "streakDays": 5
    }
  }
}
```

---

## Database Schema

### User

```javascript
{
  username:             String,  // unique, 3-30 chars
  email:                String,  // unique, validated
  password:             String,  // bcrypt hashed, min 6 chars
  age:                  Number,  // 13-120
  weight:               Number,  // 20-300 kg
  height:               Number,  // 100-250 cm
  goal:                 String,  // 'lose_weight' | 'gain_muscle' | 'maintain' | 'general_fitness'
  totalPoints:          Number,  // default: 0
  currentLevel:         Number,  // default: 1
  badges:               [ObjectId],  // refs to Badge model
  streakDays:           Number,  // default: 0
  lastActivityDate:     Date,
  resetPasswordToken:   String,
  resetPasswordExpires: Date,
  createdAt:            Date,
  updatedAt:            Date
}
```

### Activity

```javascript
{
  userId:       ObjectId,  // ref: User, required
  date:         Date,      // default: now
  steps:        Number,    // min: 0
  distance:     Number,    // min: 0, in km
  exerciseTime: Number,    // min: 0, in minutes
  calories:     Number,    // min: 0
  pointsEarned: Number,
  createdAt:    Date,
  updatedAt:    Date
}
// Index: { userId: 1, date: 1 }
```

### Badge

```javascript
{
  name:        String,   // unique
  description: String,
  icon:        String,   // emoji, default: '🏆'
  category:    String,   // 'activity' | 'streak' | 'milestone'
  requirement: {
    type:  String,  // 'steps' | 'streak' | 'total_activities' | 'points' | 'distance' | 'calories' | 'exerciseTime'
    value: Number
  },
  pointsReward: Number,
  createdAt:    Date,
  updatedAt:    Date
}
```

### Challenge

```javascript
{
  userId:       ObjectId,  // ref: User, required
  type:         String,    // 'daily' | 'weekly'
  target: {
    type:  String,  // 'steps' | 'distance' | 'calories' | 'exerciseTime' | 'points'
    value: Number
  },
  startDate:    Date,
  endDate:      Date,
  completed:    Boolean,  // default: false
  completedDate:Date,
  pointsReward: Number,   // default: 50
  createdAt:    Date,
  updatedAt:    Date
}
// Index: { userId: 1, startDate: 1, completed: 1 }
```

### Level

```javascript
{
  levelNumber: Number,  // unique, min: 1
  title:       String,
  minPoints:   Number,
  maxPoints:   Number,  // optional
  color:       String,  // hex, default: '#4CAF50'
  createdAt:   Date,
  updatedAt:   Date
}
// Index: { minPoints: 1 }
```

### Leaderboard (Cache)

```javascript
{
  type:     String,   // 'overall' | 'weekly' | 'monthly'
  category: String,   // 'points' | 'steps' | 'calories' | 'streak'
  period:   String,   // ISO week/month format
  rankings: [{
    userId:   ObjectId,
    username: String,
    value:    Number,
    rank:     Number
  }],
  lastUpdated: Date
}
// Unique Index: { type: 1, category: 1, period: 1 }
```

---

## Application Pages

| Route              | Access    | Description                            |
|--------------------|-----------|----------------------------------------|
| `/`                | Public    | Landing page with feature highlights   |
| `/about`           | Public    | About the application                  |
| `/register`        | Public    | New user sign-up form                  |
| `/login`           | Public    | Existing user login                    |
| `/forgot-password` | Public    | Initiate password reset                |
| `/dashboard`       | Protected | Main hub — overview of all stats       |
| `/activity`        | Protected | Log today's activity                   |
| `/statistics`      | Protected | Charts and trend analysis              |
| `/profile`         | Protected | Edit profile and fitness goals         |
| `/badges`          | Protected | View earned and available badges       |
| `/leaderboard`     | Protected | View rankings by category and period   |

---

## Security Features

- **JWT Authentication**: All protected routes require a valid Bearer token
- **Password Hashing**: bcryptjs with salt rounds (no plaintext passwords stored)
- **Rate Limiting**: 100 requests per 15-minute window per IP
- **Input Validation**: All inputs validated with express-validator before processing
- **CORS Protection**: Configured to only allow requests from the frontend origin
- **Token Expiry**: JWTs expire after 7 days, requiring re-authentication
- **Password Reset**: Time-limited reset tokens stored with expiry timestamps

---

## Scripts

### Backend
| Command           | Description                         |
|-------------------|-------------------------------------|
| `npm start`       | Start production server             |
| `npm run dev`     | Start development server (nodemon)  |
| `npm run init-badges` | Initialize default badge data   |

### Frontend
| Command            | Description                  |
|--------------------|------------------------------|
| `npm run dev`      | Start development server     |
| `npm run build`    | Build for production         |
| `npm run preview`  | Preview production build     |

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please ensure your code follows the existing style and all features are working correctly.

---

## License

This project is licensed under the **ISC License**.

---

## Author

**Hassan Khan**
Full-Stack Developer
GitHub: [@hassan1032](https://github.com/hassan1032)

---

> Built with passion for health, fitness, and the power of positive reinforcement through gamification.
