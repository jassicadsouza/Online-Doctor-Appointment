# Online-Doctor-Appointment
The Online Doctor Appointment System is a full-stack web application built using the MERN Stack (MongoDB, Express.js, React, and Node.js). The platform streamlines the process of scheduling healthcare appointments by allowing patients to book, manage, and cancel appointments online while providing doctors with an organized system to handle their schedules.
The application follows a modern client-server architecture and uses RESTful APIs to facilitate communication between the frontend and backend. API endpoints were extensively tested using Postman to ensure reliable CRUD operations and seamless data management.

**Features**

**Patient Features**
1. User registration and authentication
2. Secure login system
3. Book doctor appointments
4. View scheduled appointments
5. Cancel appointments
6. Update appointment details
7. Responsive user interface
   
**Doctor Features**
1. Manage appointment schedules
2. View patient appointments
3. Approve or manage bookings
4. Track daily appointment records
   
**System Features**
1. RESTful API architecture
2. Full CRUD operations
3. Real-time database updates
4. Responsive design for desktop and mobile devices
5. Structured backend architecture
6. Secure client-server communication

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Tools
- Postman
- Git
- GitHub


## 🏗️ System Architecture

```text
React Frontend
      │
      ▼
Express.js + Node.js API
      │
      ▼
MongoDB Database
```


## 🔄 CRUD Operations

### Create
- Register Users
- Book Appointments
- Add Doctor Information

### Read
- View Doctor Listings
- Retrieve Appointment Details
- Access Patient Records

### Update
- Modify Appointment Information
- Update User Profiles
- Manage Appointment Status

### Delete
- Cancel Appointments
- Remove Records


## 🗄️ Database Collections

### Users

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "encrypted_password"
}
```

### Doctors

```json
{
  "name": "Dr. Smith",
  "specialization": "Cardiologist",
  "availability": true
}
```

### Appointments

```json
{
  "patientId": "user_id",
  "doctorId": "doctor_id",
  "appointmentDate": "2026-06-10",
  "status": "Scheduled"
}
```


## 📡 API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Doctors

```http
GET /api/doctors
GET /api/doctors/:id
```

### Appointments

```http
POST /api/appointments
GET /api/appointments
PUT /api/appointments/:id
DELETE /api/appointments/:id
```


## 🚀 Installation

### Clone the Repository

```
https://github.com/jassicadsouza/Online-Doctor-Appointment
```

### Navigate to the Project

```bash
cd doctor-appointment-system
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Create Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run Backend

```bash
npm run server
```

### Run Frontend

```bash
npm start
```
## 📚 What I Learned

- Building Full-Stack Applications with MERN
- Creating RESTful APIs
- MongoDB Database Design
- Backend Development with Express.js & Node.js
- Frontend Development with React.js
- API Testing using Postman
- Implementing CRUD Functionality
- Client-Server Communication
- Git & GitHub Version Control

## 🔮 Future Enhancements

- JWT Authentication & Authorization
- Role-Based Access Control
- Appointment Reminder Notifications
- Email Integration
- Doctor Availability Calendar
- Payment Gateway Integration
- Video Consultation Support
- Admin Dashboard & Analytics


## 👨‍💻 Author
**JASSICA DSOUZA**
