# Use Case Diagram

## Room & Lab Booking System

```mermaid
%%{init: {'theme': 'default', 'themeVariables': { 'primaryColor': '#3B82F6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#1D4ED8'}}}%%
flowchart TB
    %% ============ ACTORS ============
    subgraph Actors[" "]
        direction TB
        Admin(["👤 Admin"])
        Approver(["👤 Approver"])
        Requester(["👤 Requester"])
        System(["⚙️ System"])
    end

    %% ============ ADMIN USE CASES ============
    subgraph AdminUC["Admin"]
        direction TB
        UC1["Manage Users\n(Create, Read, Update, Delete)"]
        UC2["Manage Rooms\n(Add, Edit, Delete, Toggle Status)"]
        UC3["View All Bookings"]
        UC4["Bulk Upload Rooms"]
        UC5["View Dashboard/Statistics"]
        UC6["Reallocate Bookings\n(when room to maintenance)"]
    end

    %% ============ APPROVER USE CASES ============
    subgraph ApproverUC["Approver"]
        direction TB
        UC7["View Pending Booking Requests"]
        UC8["Approve Booking Request"]
        UC9["Reject Booking Request\n(with remarks)"]
        UC10["Manage Rooms\n(View, Edit)"]
        UC11["View Room Availability"]
        UC12["View Dashboard"]
    end

    %% ============ REQUESTER USE CASES ============
    subgraph RequesterUC["Requester"]
        direction TB
        UC13["Register / Login"]
        UC14["Search Available Rooms\n(by date, time, capacity)"]
        UC15["Book a Room\n(Date, Time Slot, Purpose)"]
        UC16["View My Bookings"]
        UC17["Cancel Own Booking"]
        UC18["View Room Schedule/Calendar"]
    end

    %% ============ SYSTEM USE CASES ============
    subgraph SystemUC["System (Automated)"]
        direction TB
        UC19["Auto-generate Room ID\n(Building-Floor-RoomCode)"]
        UC20["Check Room Availability\n(Prevent Double Booking)"]
        UC21["Send Notification\n(Approval/Rejection)"]
        UC22["Auto-reject Expired Bookings"]
        UC23["Alert on Room Maintenance\n(Find Affected Bookings)"]
    end

    %% ============ RELATIONSHIPS ============

    %% Admin relationships
    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6

    %% Approver relationships
    Approver --> UC7
    Approver --> UC8
    Approver --> UC9
    Approver --> UC10
    Approver --> UC11
    Approver --> UC12

    %% Requester relationships
    Requester --> UC13
    Requester --> UC14
    Requester --> UC15
    Requester --> UC16
    Requester --> UC17
    Requester --> UC18

    %% System relationships (include)
    System ..> UC19 : <<include>>
    System ..> UC20 : <<include>>
    System ..> UC21 : <<include>>
    System ..> UC22 : <<include>>
    System ..> UC23 : <<include>>

    %% UC15 includes UC20 (check availability)
    UC15 ..> UC20 : <<include>>

    %% UC6 includes UC23 (find affected)
    UC6 ..> UC23 : <<include>>

    %% UC2 includes UC6 (when setting to maintenance)
    UC2 ..> UC6 : <<extend>>
</style>
```

### Use Case Descriptions

| Use Case ID | Name | Actor | Description |
|-------------|------|-------|-------------|
| UC1 | Manage Users | Admin | CRUD operations on user accounts |
| UC2 | Manage Rooms | Admin | Add, edit, delete rooms, toggle maintenance |
| UC3 | View All Bookings | Admin | View all bookings across all users |
| UC4 | Bulk Upload | Admin | Upload multiple rooms via CSV |
| UC5 | View Dashboard | Admin | View statistics and charts |
| UC6 | Reallocate Bookings | Admin | Move bookings to alternative rooms |
| UC7 | View Pending | Approver | See all pending booking requests |
| UC8 | Approve Booking | Approver | Approve a booking request |
| UC9 | Reject Booking | Approver | Reject with optional remarks |
| UC10 | Manage Rooms | Approver | View and edit room details |
| UC11 | View Availability | Approver | Check room schedules |
| UC12 | View Dashboard | Approver | View approver-specific statistics |
| UC13 | Register/Login | Requester | Authenticate to system |
| UC14 | Search Rooms | Requester | Find available rooms |
| UC15 | Book Room | Requester | Create new booking request |
| UC16 | View My Bookings | Requester | List own bookings |
| UC17 | Cancel Booking | Requester | Cancel own pending/approved booking |
| UC18 | View Schedule | Requester | See room calendar |
| UC19 | Generate Room ID | System | Auto-generate unique room ID |
| UC20 | Check Availability | System | Prevent double booking |
| UC21 | Send Notification | System | Notify users of status changes |
| UC22 | Auto-reject Expired | System | Cancel past-date pending bookings |
| UC23 | Alert Maintenance | System | Find affected bookings for maintenance |
