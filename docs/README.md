# Room & Lab Booking System - Documentation

## Project Overview
A full-stack room and lab booking system with role-based access control (Admin, Approver, Requester).

## Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS + Lucide Icons
- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: MongoDB Atlas

## Project Structure
```
claudelogbook/
├── backend/                 # Express API server
│   ├── controllers/       # Business logic
│   ├── middleware/         # Auth & validation
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── utils/             # Helpers
│   └── server.js          # Entry point
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/        # Page components
│   │   ├── services/     # API client
│   │   └── App.jsx       # Routes
│   └── package.json
├── docs/                   # Documentation
│   └── diagrams/          # UML diagrams (Mermaid)
└── README.md
```

---

## Documentation Index

### Diagrams (Mermaid Format)
All diagrams are in `docs/diagrams/` folder:

| Diagram | File | Purpose |
|---------|------|---------|
| Use Case | `diagrams/use-case-diagram.md` | System functionality overview |
| Class | `diagrams/class-diagram.md` | Data model structure |
| Sequence | `diagrams/sequence-diagram.md` | Interaction flows |
| Activity | `diagrams/activity-diagram.md` | Business processes |
| State | `diagrams/state-diagram.md` | Object lifecycles |
| Component | `diagrams/component-diagram.md` | System architecture |

---

## Features

### Admin
- Dashboard with statistics
- Manage users (CRUD)
- Manage rooms (CRUD + toggle maintenance)
- Bulk upload rooms via CSV
- View all bookings
- Reallocate bookings when setting room to maintenance

### Approver
- Dashboard with statistics
- View pending booking requests
- Approve/Reject bookings with remarks
- Manage rooms (view, edit)
- View room availability calendar

### Requester
- Dashboard with statistics
- Search available rooms (date, time, capacity)
- Book rooms (select date, time slot, purpose)
- View own bookings
- Cancel own bookings
- View room schedule calendar

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User register (Admin only) |
| GET | `/api/auth/me` | Get current user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Rooms
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rooms` | List rooms (filter by status, capacity) |
| POST | `/api/rooms` | Create room |
| PUT | `/api/rooms/:id` | Update room |
| PATCH | `/api/rooms/:id/status` | Toggle room status |
| DELETE | `/api/rooms/:id` | Delete room |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings/my` | Get my bookings (Requester) |
| POST | `/api/bookings` | Create booking (Requester) |
| GET | `/api/bookings/pending` | Get pending bookings (Approver) |
| PATCH | `/api/bookings/:id/approve` | Approve booking (Approver) |
| PATCH | `/api/bookings/:id/reject` | Reject booking (Approver) |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications` | Get notifications |
| PATCH | `/api/notifications/:id/read` | Mark as read |

---

## Data Models

### User
```javascript
{
  employeeId: String,     // Required, Unique (e.g., "EMP001")
  name: String,           // Required
  email: String,          // Required, Unique
  password: String,       // Required, Hashed
  role: Enum,            // 'admin' | 'approver' | 'requester'
  status: Enum,          // 'active' | 'blocked'
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### Room
```javascript
{
  roomId: String,         // Auto-generated (e.g., "AFF101")
  name: String,           // Required, Unique
  building: String,
  floor: String,
  roomCode: String,
  capacity: Number,       // Required
  facilities: [String],   // e.g., ['Projector', 'AC']
  status: Enum,          // 'available' | 'maintenance'
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### Booking
```javascript
{
  bookingId: String,      // Auto-generated (e.g., "BK-00001")
  userId: ObjectId,       // Ref: User
  roomId: ObjectId,       // Ref: Room
  date: Date,             // Required
  startTime: String,      // Required (e.g., "09:00")
  endTime: String,        // Required (e.g., "11:00")
  purpose: String,        // Required
  status: Enum,           // 'pending' | 'approved' | 'rejected'
  remarks: String,        // Optional (rejection reason)
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### Notification
```javascript
{
  userId: ObjectId,       // Ref: User
  type: Enum,             // 'approval' | 'rejection' | 'reminder' | 'room_maintenance'
  title: String,
  message: String,
  isRead: Boolean,        // Default: false
  relatedBookingId: ObjectId,
  createdAt: DateTime
}
```

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Seed Database
```bash
cd backend
npm run seed
```

---

## Demo Credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@jims.org | admin123 |
| Approver | approver@jims.org | approver123 |
| Requester | requester@jims.org | requester123 |
| Requester | john@jims.org | john123 |
| Requester | sarah@jims.org | sarah123 |
| Requester | mike@jims.org | mike123 |
| Requester | emily@jims.org | emily123 |

---

## License
MIT
