# CampusPulse — Smart University Campus Issue Reporting System

**Report campus problems. Track progress. Improve university life.**

CampusPulse is a web-based university campus issue reporting and management platform designed initially for Mekelle University. It provides a centralized system where students can report problems around campus, track the progress of their submissions, and receive notifications when administrators update their reports.

Administrators can manage submitted reports, review issue details, update their status, and communicate progress through the platform.

The goal of CampusPulse is to improve communication between students and university administration, make campus problems easier to track, and support a more organized approach to campus maintenance and issue resolution.

---

## 1. Project Overview

Universities experience different campus-related problems, including:

- Water supply interruptions.
- Electricity problems.
- Waste management issues.
- Damaged buildings and infrastructure.
- Safety concerns.
- Other campus maintenance problems.

Without a centralized reporting system, students may have difficulty reporting these problems, following up on their progress, or knowing whether they have been addressed.

CampusPulse addresses this challenge by providing a centralized digital platform for reporting, monitoring, and managing campus issues.

### Main objectives

- Provide students with a convenient way to report campus problems.
- Allow students to attach images and identify issue locations.
- Enable students to monitor the status of submitted reports.
- Help administrators organize and manage campus issues.
- Notify relevant users when report statuses change.
- Improve transparency and communication between students and administration.

## 2. User Roles

### Student

Students can:

- Register and log in.
- Access their student dashboard.
- Submit campus issue reports.
- Select an issue category.
- Describe the problem and specify its location.
- Select a location on the campus map.
- Upload supporting images.
- View their submitted reports.
- Search and filter their reports.
- Support reports through the support feature.
- Track report status and status history.
- Receive notifications.
- Mark notifications as read.

### Administrator

Administrators can:

- Log in using an administrator account.
- Access the administrator dashboard.
- View campus report statistics.
- View and search submitted reports.
- Filter reports by category and status.
- View detailed report information.
- Review reporter information.
- Update report statuses.
- Add notes when updating report statuses.
- View report status history.
- Receive and manage notifications.

## 3. Main Features

### Authentication and Authorization

- Student registration and login.
- Password hashing using bcryptjs.
- JSON Web Token (JWT) authentication.
- Protected frontend routes.
- Backend authentication middleware.
- Role-based authorization for students and administrators.

### Campus Issue Reporting

Students can submit reports containing:

- Report title.
- Issue category.
- Detailed description.
- Campus location.
- Geographic coordinates.
- Supporting image.

Supported issue categories:

- Water
- Electricity
- Waste
- Infrastructure
- Safety
- Other

### Campus Map Integration

CampusPulse integrates an interactive campus map using React Leaflet and Leaflet.

Students can select a location on the map when submitting an issue. Reports can also display their geographic locations.

### Image Upload

CampusPulse uses Cloudinary to store uploaded report images.

The frontend validates image files and limits uploads to 5 MB. Supported image formats include JPEG, PNG, WEBP, and GIF.

### Report Management

Reports support the following statuses:

- Pending
- In Progress
- Resolved
- Rejected

Administrators can update report statuses, provide notes, and maintain a status history.

### Report Support

Authenticated users can support reports. The system tracks supporters and allows support to be added or removed.

### Notifications

Users can:

- View their notifications.
- Check unread notification counts.
- Mark individual notifications as read.
- Mark all notifications as read.

Notifications are generated when relevant report events occur.

### Dashboards

The student dashboard provides access to personal reports, report statistics, and campus information.

The administrator dashboard provides report statistics and recently submitted reports.

## 4. Technology Stack

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- React Leaflet
- Leaflet
- Lucide React
- Vitest
- React Testing Library

### Backend

- Node.js
- Express.js
- JavaScript
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

### Image Storage

- Cloudinary

### Development and Deployment

- Git
- GitHub
- Vercel — frontend deployment
- Render — backend deployment
- MongoDB Atlas — cloud database

## 5. Project Architecture

CampusPulse follows a client-server architecture.

The React frontend communicates with the Node.js and Express backend through REST API endpoints. The backend handles authentication, authorization, business logic, report management, and notifications.

MongoDB stores application data, while Cloudinary stores uploaded report images.

```text
                 CAMPUSPULSE
                      |
          +-----------+-----------+
          |                       |
     FRONTEND                  BACKEND
   React + Vite             Node.js + Express
          |                       |
          |                  Authentication
          |                  Authorization
          |                  Business Logic
          |                  REST API Routes
          |                       |
          +------ HTTP/API -------+
                                  |
                    +-------------+-------------+
                    |             |             |
                 MongoDB      Cloudinary     Notifications
                 Atlas        Image Storage  in MongoDB
```

### Frontend Structure

```text
src/
├── assets/
├── components/
│   ├── common/
│   ├── landing/
│   ├── layout/
│   ├── maps/
│   └── reports/
├── context/
├── data/
├── features/
├── hooks/
├── pages/
│   ├── admin/
│   └── student/
├── services/
├── test/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

### Backend Structure

```text
server/
├── config/
│   └── db.js
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── models/
│   ├── User.js
│   ├── Report.js
│   └── Notification.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── reportRoutes.js
│   ├── adminRoutes.js
│   └── notificationRoutes.js
├── tests/
│   └── server.test.js
├── app.js
└── server.js
```

## 6. Database Models

CampusPulse uses MongoDB with Mongoose models.

### User

Stores:

- Name
- Email
- Password hash
- Role
- Creation and update timestamps

Supported roles: `student` and `admin`.

### Report

Stores:

- Title
- Description
- Category
- Location
- Geographic coordinates
- Image URL
- Status
- Status history
- Reporter
- Supporters
- Creation and update timestamps

### Notification

Stores:

- Recipient
- Related report
- Notification type
- Title
- Message
- Read status
- Creation and update timestamps

## 7. API Documentation

All API endpoints use the base path:

`/api`

### Health

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check backend health |

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a student |
| POST | `/auth/login` | Authenticate a user |

### Users

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/users/me` | Get authenticated user information |

### Reports

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/reports` | Submit a report |
| GET | `/reports` | Retrieve reports |
| GET | `/reports/my` | Retrieve the current user's reports |
| GET | `/reports/:id` | Retrieve report details |
| PATCH | `/reports/:id/support` | Toggle report support |

### Administrator

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/admin/dashboard` | Retrieve dashboard statistics |
| GET | `/admin/reports` | Retrieve reports for administration |
| GET | `/admin/reports/:id` | Retrieve an administrative report detail |
| PATCH | `/admin/reports/:id/status` | Update report status |

### Notifications

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/notifications` | Retrieve notifications |
| GET | `/notifications/unread-count` | Retrieve unread count |
| PATCH | `/notifications/:id/read` | Mark one notification as read |
| PATCH | `/notifications/read-all` | Mark all notifications as read |

**Authentication:** Protected endpoints require a valid JWT access token in the request header:

`Authorization: Bearer YOUR_TOKEN`

Administrator endpoints additionally require the administrator role.

## 8. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- MongoDB Atlas account
- Cloudinary account

### Clone the repository

```bash
git clone https://github.com/keiven12a/campuspulse.git
cd campuspulse
```

### Install frontend dependencies

```bash
npm install
```

### Install backend dependencies

```bash
cd server
npm install
```

### Configure backend environment variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

### Configure frontend environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_cloudinary_upload_preset
```

Never commit real credentials or secret values to GitHub.

### Run the backend

From the `server` directory:

```bash
npm run dev
```

### Run the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local development URL displayed by Vite, normally:

`http://localhost:5173`

## 9. Testing

CampusPulse uses Vitest, React Testing Library, Node.js test runner, and Supertest.

### Frontend tests

From the project root:

```bash
npm run test:run
```

### Backend tests

From the `server` directory:

```bash
npm test
```

Previously verified results:

- Frontend: 6 tests passed.
- Backend: 15 tests passed.
- Total: 21 tests passed, 0 failed.

## 10. Deployment

The project uses the following deployment services:

| Application component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image storage | Cloudinary |

### Live application

**Frontend:** https://campuspulse-mekelle-university.vercel.app/

**Backend:** https://campuspulse-dxc3.onrender.com

**GitHub repository:** https://github.com/keiven12a/campuspulse

## 11. Screenshots

Screenshots of the application will be added here to demonstrate its main interfaces.

Suggested screenshots:

### Landing Page

The CampusPulse landing page introduces the platform and its main features.

![CampusPulse Landing Page](screenshots/landing-page.png)

### Student Dashboard
The student dashboard provides an overview of submitted reports,
report statuses, campus locations, and recent campus activity.

![CampusPulse Student Dashboard](screenshots/student-dashboard.png)


### Report an Issue

Students can submit campus problems by providing
issue details, selecting a campus location, and
attaching supporting images.

![CampusPulse Report Issue](screenshots/report-issue.png)


### My Reports

Students can view and track their submitted campus
reports, search and filter issues, and see their
current statuses.

![CampusPulse My Reports](screenshots/my-reports.png)


### Report Details

Students can view complete information about their
submitted issues, support reports, and track status
updates through the report timeline.

![CampusPulse Report Details](screenshots/report-details.webp)


### Notifications

Students receive notifications when administrators
update their campus reports. They can view notification
messages, check unread counts, and navigate to reports.

![CampusPulse Notifications](screenshots/notifications.webp)


### Admin Dashboard

Administrators can monitor campus reports through
a centralized dashboard showing report statistics,
current statuses, and recently submitted issues.

![CampusPulse Admin Dashboard](screenshots/admin-dashboard.png)


### Administrator Manage Reports

Administrators can review and manage submitted campus
reports, search and filter issues, monitor report statuses,
and open individual reports for further review.

![CampusPulse Manage Reports](screenshots/manage-reports.webp)


### Admin Report Details

Administrators can inspect individual campus reports,
review submitted information, update report statuses,
add administrative notes, and track status history.

![CampusPulse Admin Report Details](screenshots/admin-report-details.webp)


### Admin Notifications

Administrators receive notifications when students
submit new campus reports. They can review notification
messages and open reports directly from the notification list.

![CampusPulse Admin Notifications](screenshots/admin-notifications.webp)


### User Registration

New students can create a CampusPulse account by
providing their full name, email address, and password.

![CampusPulse Registration](screenshots/registration.webp)


### Login Page

The login page allows registered students and administrators to securely access their CampusPulse accounts.

![CampusPulse Login Page](screenshots/login.png)

## 12. Future Improvements


Potential future development directions include:

- Expand the platform to support additional university campuses.
- Introduce more campus management modules.
- Improve analytics and reporting.
- Add more advanced notification options.
- Improve duplicate report detection.
- Introduce additional administrative workflows.
- Improve performance through code splitting and optimization.

These are future development possibilities, not claims about currently implemented functionality.

## 13. Project Status

CampusPulse currently provides a working foundation for campus issue reporting and management, including student and administrator functionality, authentication, report management, map integration, image uploads, and notifications.

The project is deployed and has passed the previously recorded frontend and backend test suites.

## 14. Author and Repository

**Project:** CampusPulse

**GitHub:** https://github.com/keiven12a/campuspulse

**Primary scope:** Mekelle University campus

**Project type:** Full-stack web application

---

**CampusPulse — Making campus problems visible, trackable, and easier to resolve.**
