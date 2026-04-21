# Component Diagram

## Room & Lab Booking System

---

## Component Diagram 1: High-Level Architecture

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#3B82F6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#1D4ED8'}}}%%
C4Context
    title System Architecture - Room & Lab Booking System

    Person(user_admin, "Admin", "Manages users, rooms, views all bookings")
    Person(user_approver, "Approver", "Reviews and approves/rejects booking requests")
    Person(user_requester, "Requester", "Books rooms, views own bookings")

    System_Boundary(system, "Room & Lab Booking System") {
        Container(frontend, "React Frontend", "Vite + React 18", "User interface for all roles")
        Container(backend, "Express API", "Node.js + Express", "REST API backend")
        ContainerDb(database, "MongoDB", "MongoDB Atlas", "Primary database")
    }

    System_Ext(email_system, "Email Service", "Sends email notifications")
    System_Ext(mongodb Atlas, "MongoDB Atlas", "Cloud database hosting")

    Rel(user_admin, frontend, "Uses", "HTTPS")
    Rel(user_approver, frontend, "Uses", "HTTPS")
    Rel(user_requester, frontend, "Uses", "HTTPS")

    Rel(frontend, backend, "Calls", "REST/HTTPS")
    Rel(backend, database, "Reads/Writes", "MongoDB Wire Protocol")
    Rel(backend, email_system, "Sends notifications", "SMTP")
```

---

## Component Diagram 2: Backend Components

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#10B981', 'primaryTextColor': '#fff', 'primaryBorderColor': '#047857'}}}%%
flowchart TB
    subgraph Client["Client Layer"]
        Browser["🌐 Browser / React App"]
    end

    subgraph Backend["Backend Server (Node.js + Express)"]
        subgraph Routes["Routes"]
            authRoutes["/api/auth<br/>authRoutes.js"]
            userRoutes["/api/users<br/>userRoutes.js"]
            roomRoutes["/api/rooms<br/>roomRoutes.js"]
            bookingRoutes["/api/bookings<br/>bookingRoutes.js"]
            notificationRoutes["/api/notifications<br/>notificationRoutes.js"]
            bulkUploadRoutes["/api/bulk-upload<br/>bulkUploadRoutes.js"]
        end

        subgraph Controllers["Controllers"]
            authController["authController.js<br/>login, register, getMe"]
            userController["userController.js<br/>CRUD users"]
            roomController["roomController.js<br/>CRUD rooms, toggle status"]
            bookingController["bookingController.js<br/>create, approve, reject"]
            notificationController["notificationController.js<br/>CRUD notifications"]
            bulkUploadController["bulkUploadController.js<br/>CSV upload"]
        end

        subgraph Middleware["Middleware"]
            auth["auth.js<br/>JWT protect, authorize"]
            validation["validation.js<br/>express-validator"]
        end

        subgraph Models["Models (Mongoose)"]
            UserModel["User.js<br/>Schema & methods"]
            RoomModel["Room.js<br/>Schema & methods"]
            BookingModel["Booking.js<br/>Schema & methods"]
            NotificationModel["Notification.js<br/>Schema & methods"]
        end

        subgraph Utils["Utilities"]
            apiResponse["apiResponse.js<br/>Standard responses"]
            seeder["seeder.js<br/>Database seeding"]
        end
    end

    subgraph Database["Database (MongoDB Atlas)"]
        MongoDB["🍃 MongoDB<br/>Collections:<br/>- users<br/>- rooms<br/>- bookings<br/>- notifications"]
    end

    %% Route to Controller connections
    authRoutes --> authController
    userRoutes --> userController
    roomRoutes --> roomController
    bookingRoutes --> bookingController
    notificationRoutes --> notificationController
    bulkUploadRoutes --> bulkUploadController

    %% Controller to Model connections
    authController --> UserModel
    userController --> UserModel
    roomController --> RoomModel
    bookingController --> BookingModel
    bookingController --> RoomModel
    notificationController --> NotificationModel
    bulkUploadController --> RoomModel

    %% Middleware connections
    authRoutes --> auth
    userRoutes --> auth
    roomRoutes --> auth
    bookingRoutes --> auth
    notificationRoutes --> auth
    auth --> authController

    %% Database connections
    UserModel <--> MongoDB
    RoomModel <--> MongoDB
    BookingModel <--> MongoDB
    NotificationModel <--> MongoDB

    %% Client connections
    Browser --> authRoutes
    Browser --> userRoutes
    Browser --> roomRoutes
    Browser --> bookingRoutes
    Browser --> notificationRoutes
```

---

## Component Diagram 3: Frontend Components

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#F59E0B', 'primaryTextColor': '#fff', 'primaryBorderColor': '#D97706'}}}%%
flowchart TB
    subgraph App["src/"]
        subgraph Pages["Pages / Views"]
            subgraph Auth["Auth Pages"]
                Login["Login.jsx<br/>User authentication"]
            end

            subgraph AdminPages["Admin Pages"]
                AdminDashboard["AdminDashboard.jsx<br/>Statistics & overview"]
                ManageUsers["ManageUsers.jsx<br/>User CRUD"]
                ManageRooms["ManageRooms.jsx<br/>Room CRUD & toggle"]
                AdminBookingsView["AdminBookingsView.jsx<br/>All bookings"]
                AdminRoomManagement["AdminRoomManagement.jsx<br/>Room details & maintenance"]
                AdminBulkUpload["AdminBulkUpload.jsx<br/>CSV upload"]
                AdminScheduleView["AdminScheduleView.jsx<br/>Calendar view"]
            end

            subgraph ApproverPages["Approver Pages"]
                ApproverDashboard["ApproverDashboard.jsx<br/>Statistics"]
                BookingRequests["BookingRequests.jsx<br/>Pending requests"]
                ApproverRooms["ApproverRooms.jsx<br/>Room management"]
                ApproverScheduleView["ApproverScheduleView.jsx<br/>Calendar view"]
            end

            subgraph RequesterPages["Requester Pages"]
                RequesterDashboard["RequesterDashboard.jsx<br/>My bookings overview"]
                SearchRooms["SearchRooms.jsx<br/>Find & book rooms"]
                MyBookings["MyBookings.jsx<br/>My bookings list"]
                RequesterScheduleView["RequesterScheduleView.jsx<br/>My schedule"]
            end
        end

        subgraph Components["Reusable Components"]
            subgraph Common["common/"]
                Button["Button.jsx<br/>Button component"]
                Input["Input.jsx<br/>Form input"]
                Card["Card.jsx<br/>Card container"]
                Table["Table.jsx<br/>Data table"]
                StatusBadge["StatusBadge.jsx<br/>Status display"]
                PasswordInput["PasswordInput.jsx<br/>Password field"]
                Loader["Loader.jsx<br/>Loading spinner"]
                IconButton["IconButton.jsx<br/>Icon-only button"]
                ScheduleCalendar["ScheduleCalendar.jsx<br/>Calendar component"]
                NotificationBell["NotificationBell.jsx<br/>Notification indicator"]
            end

            subgraph Layout["layout/"]
                Navbar["Navbar.jsx<br/>Top navigation"]
                Sidebar["Sidebar.jsx<br/>Side navigation"]
                DashboardLayout["DashboardLayout.jsx<br/>Layout wrapper"]
            end
        end

        subgraph Services["services/"]
            API["api.js<br/>Axios instance & API calls"]
        end

        subgraph Context["context/"]
            AuthContext["AuthContext.jsx<br/>Auth state & login/logout"]
        end

        subgraph Routing["Routing"]
            Router["App.jsx<br/>Routes & ProtectedRoute"]
        end
    end

    %% Service connections
    API --> AuthContext

    %% Page to Component connections
    Login --> AuthContext
    Login --> Button
    Login --> Input
    Login --> Card

    AdminDashboard --> Card
    AdminDashboard --> StatCard
    ManageUsers --> Table
    ManageUsers --> Button
    ManageRooms --> Card
    ManageRooms --> Input
    AdminBookingsView --> Table
    AdminBulkUpload --> Button

    BookingRequests --> Table
    BookingRequests --> Button
    ApproverRooms --> Card

    SearchRooms --> Card
    SearchRooms --> Input
    MyBookings --> Table

    %% Layout connections
    DashboardLayout --> Navbar
    DashboardLayout --> Sidebar
    AdminDashboard --> DashboardLayout
    ManageUsers --> DashboardLayout
    ManageRooms --> DashboardLayout
    BookingRequests --> DashboardLayout
    SearchRooms --> DashboardLayout

    %% Routing connections
    Router --> ProtectedRoute
    ProtectedRoute --> Login
    ProtectedRoute --> AdminDashboard
    ProtectedRoute --> ApproverDashboard
    ProtectedRoute --> RequesterDashboard
```

---

## Component Diagram 4: Data Flow Architecture

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#EF4444', 'primaryTextColor': '#fff', 'primaryBorderColor': '#DC2626'}}}%%
flowchart LR
    subgraph Frontend["Frontend (React)"]
        UI["UI Components<br/>(Button, Input, Table)"]
        State["State Management<br/>(useState, Context)"]
        API["API Service<br/>(Axios)"]
    end

    subgraph Backend["Backend (Express)"]
        subgraph Layer1["Route Layer"]
            R1["POST /auth/login"]
            R2["GET /rooms"]
            R3["POST /bookings"]
            R4["PATCH /bookings/:id/approve"]
            R5["PATCH /rooms/:id/status"]
        end

        subgraph Layer2["Controller Layer"]
            C1["authController"]
            C2["roomController"]
            C3["bookingController"]
        end

        subgraph Layer3["Middleware Layer"]
            M1["JWT Verify"]
            M2["Role Check"]
            M3["Validation"]
        end

        subgraph Layer4["Model Layer"]
            Mo1["User Model"]
            Mo2["Room Model"]
            Mo3["Booking Model"]
        end
    end

    subgraph Database["MongoDB"]
        DB["Collections<br/>(users, rooms, bookings)"]
    end

    %% Frontend to Backend
    UI --> State
    State --> API
    API --> R1
    API --> R2
    API --> R3
    API --> R4
    API --> R5

    %% Route to Controller
    R1 --> M1
    R2 --> M1
    R3 --> M1
    R4 --> M1
    R4 --> M2
    R5 --> M1
    R5 --> M2

    M1 --> C1
    M1 --> C2
    M1 --> C3

    %% Controller to Model
    C1 --> Mo1
    C2 --> Mo2
    C2 --> Mo3
    C3 --> Mo3

    %% Model to Database
    Mo1 <--> DB
    Mo2 <--> DB
    Mo3 <--> DB
```

---

## Component Diagram 5: Module Structure

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#8B5CF6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#7C3AED'}}}%%
graph TB
    subgraph Project["Project Structure"]
        subgraph Backend["backend/"]
            B1["server.js<br/>Entry point"]
            B2["routes/<br/>Route definitions"]
            B3["controllers/<br/>Business logic"]
            B4["models/<br/>Mongoose schemas"]
            B5["middleware/<br/>Auth & validation"]
            B6["utils/<br/>Helpers"]
            B7["config/<br/>Configuration"]
        end

        subgraph Frontend["frontend/src/"]
            F1["main.jsx<br/>React entry"]
            F2["App.jsx<br/>Routing"]
            F3["pages/<br/>Page components"]
            F4["components/<br/>Reusable UI"]
            F5["services/<br/>API calls"]
            F6["context/<br/>React context"]
            F7["hooks/<br/>Custom hooks"]
        end

        subgraph Docs["docs/"]
            D1["diagrams/<br/>Mermaid diagrams"]
            D2["README.md<br/>Documentation"]
        end
    end

    style Backend fill:#10B981,color:#fff
    style Frontend fill:#3B82F6,color:#fff
    style Docs fill:#F59E0B,color:#fff
```

---

## Component Diagram 6: Deployment Architecture

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#06B6D4', 'primaryTextColor': '#fff', 'primaryBorderColor': '#0891B2'}}}%%
flowchart TB
    subgraph Clients["Client Tier"]
        User1["👤 Admin Browser"]
        User2["👤 Approver Browser"]
        User3["👤 Requester Browser"]
    end

    subgraph Cloud["Cloud / Infrastructure"]
        subgraph Frontend["Frontend Tier"]
            Vercel["▲ Vercel / Netlify<br/>React Static Hosting"]
        end

        subgraph Backend["Backend Tier"]
            Railway["🚂 Railway / Render<br/>Node.js Server"]
            Render["🐳 Render Container<br/>Express API"]
        end

        subgraph Data["Data Tier"]
            MongoDB["🍃 MongoDB Atlas<br/>M0 Free Tier<br/>(Shared)"]
        end
    end

    subgraph External["External Services"]
        JWT["🔐 JWT Auth<br/>Token based"]
        SMTP["📧 Email Service<br/>Notifications"]
    end

    %% Client connections
    User1 --> HTTPS1["HTTPS"]
    User2 --> HTTPS1
    User3 --> HTTPS1
    HTTPS1 --> Vercel

    %% Frontend to Backend
    Vercel --> HTTPS2["HTTPS"]
    HTTPS2 --> Railway
    HTTPS2 --> Render

    %% Backend to Database
    Railway --> MongoWire["MongoDB Wire Protocol"]
    Render --> MongoWire
    MongoWire --> MongoDB

    %% Backend to External
    Railway --> JWT
    Railway --> SMTP
    Render --> JWT
    Render --> SMTP

    %% Styling
    style Vercel fill:#000000,color:#fff
    style Railway fill:#00C7B7,color:#fff
    style Render fill:#46E3B7,color:#000
    style MongoDB fill:#47A248,color:#fff
    style JWT fill:#FF6B6B,color:#fff
    style SMTP fill:#FFA500,color:#fff
```

---

## Component Responsibilities

### Backend Modules

| Component | Responsibility | Key Functions |
|-----------|---------------|---------------|
| `server.js` | App entry, middleware setup | Express app configuration |
| `routes/*.js` | Route definitions | Map URLs to controllers |
| `controllers/*.js` | Business logic | Process requests, return responses |
| `models/*.js` | Data schema & validation | MongoDB document structure |
| `middleware/auth.js` | Authentication | JWT verify, role check |
| `middleware/validation.js` | Input validation | express-validator rules |
| `utils/apiResponse.js` | Response formatting | Standard success/error format |
| `utils/seeder.js` | Database seeding | Populate test data |

### Frontend Modules

| Component | Responsibility | Key Functions |
|-----------|---------------|---------------|
| `App.jsx` | Route configuration | Protected routes setup |
| `pages/*` | Page components | Role-specific views |
| `components/common/*` | Reusable UI | Button, Input, Card, Table |
| `components/layout/*` | Layout components | Navbar, Sidebar, Layout |
| `services/api.js` | API client | Axios instance, API methods |
| `context/AuthContext.jsx` | Auth state | Login, logout, user state |

### API Endpoints Summary

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/auth/login | User login | Public |
| POST | /api/auth/register | User register | Public |
| GET | /api/auth/me | Get current user | Protected |
| GET | /api/users | List all users | Admin |
| POST | /api/users | Create user | Admin |
| PUT | /api/users/:id | Update user | Admin |
| DELETE | /api/users/:id | Delete user | Admin |
| GET | /api/rooms | List rooms | All roles |
| POST | /api/rooms | Create room | Admin |
| PUT | /api/rooms/:id | Update room | Admin |
| PATCH | /api/rooms/:id/status | Toggle status | Admin |
| DELETE | /api/rooms/:id | Delete room | Admin |
| GET | /api/bookings/my | My bookings | Requester |
| POST | /api/bookings | Create booking | Requester |
| GET | /api/bookings/pending | Pending requests | Approver |
| PATCH | /api/bookings/:id/approve | Approve | Approver |
| PATCH | /api/bookings/:id/reject | Reject | Approver |
| GET | /api/notifications | My notifications | All roles |
| PATCH | /api/notifications/:id/read | Mark as read | All roles |
| POST | /api/bulk-upload | Upload CSV | Admin |
