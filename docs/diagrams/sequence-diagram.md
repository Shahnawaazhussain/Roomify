# Sequence Diagram

## Room & Lab Booking System

---

## Scenario 1: User Login

```mermaid
%%{init: {'theme': 'default', 'themeVariables': { 'primaryColor': '#3B82F6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#1D4ED8'}}}%%
sequenceDiagram
    actor User
    participant Frontend
    participant API
    participant AuthController
    participant UserModel
    participant JWT

    User->>Frontend: Enter email & password
    Frontend->>API: POST /api/auth/login {email, password}
    API->>AuthController: login(email, password)
    AuthController->>UserModel: findByEmail(email)
    UserModel-->>AuthController: User object

    alt User not found or blocked
        AuthController-->>API: Invalid credentials error
        API-->>Frontend: 401 Unauthorized
        Frontend-->>User: Show error message
    else Credentials valid
        AuthController->>UserModel: comparePassword(password)
        UserModel-->>AuthController: Password matches
        AuthController->>JWT: sign({id, role}, secret)
        JWT-->>AuthController: JWT token
        AuthController-->>API: {token, user}
        API-->>Frontend: {token, user: {id, name, email, role}}
        Frontend->>Frontend: Store token in localStorage
        Frontend-->>User: Redirect to role-based dashboard
    end
```

---

## Scenario 2: Book a Room

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#10B981', 'primaryTextColor': '#fff', 'primaryBorderColor': '#047857'}}}%%
sequenceDiagram
    actor Requester
    participant Frontend
    participant API
    participant BookingController
    participant BookingModel
    participant RoomModel
    participant NotificationModel

    Requester->>Frontend: Search rooms (date, time, capacity)
    Frontend->>API: GET /api/rooms?status=available&minCapacity=X
    API->>RoomModel: find({status: available, capacity: {$gte: X}})
    RoomModel-->>API: List of available rooms
    API-->>Frontend: Available rooms list
    Frontend-->>Requester: Display rooms

    Requester->>Frontend: Select room, date, time, enter purpose
    Frontend->>API: POST /api/bookings {roomId, date, startTime, endTime, purpose}
    API->>BookingController: createBooking(data)
    BookingController->>BookingModel: find({roomId, date, status: {$in: [pending, approved]}})

    Note over BookingController: Check for time conflicts

    alt Time slot conflicts with existing booking
        BookingModel-->>BookingController: Conflict found
        BookingController-->>API: 400 Booking time conflict
        API-->>Frontend: Error: Room not available
        Frontend-->>Requester: Show conflict error
    else Time slot available
        BookingModel-->>BookingController: No conflicts
        BookingController->>BookingModel: create({...data, status: 'pending', bookingId: 'BK-XXXXX'})
        BookingModel-->>BookingController: New booking created
        BookingController->>NotificationModel: create({userId: approvers, type: 'new_request'})
        NotificationModel-->>BookingController: Notification created
        BookingController-->>API: {booking, message: 'Booking created'}
        API-->>Frontend: Success: Booking pending approval
        Frontend-->>Requester: Show success & redirect to My Bookings
    end
```

---

## Scenario 3: Approve a Booking

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#F59E0B', 'primaryTextColor': '#fff', 'primaryBorderColor': '#D97706'}}}%%
sequenceDiagram
    actor Approver
    participant Frontend
    participant API
    participant BookingController
    participant BookingModel
    participant NotificationModel

    Approver->>Frontend: Navigate to Booking Requests
    Frontend->>API: GET /api/bookings/pending
    API->>BookingController: getPendingBookings()
    BookingController->>BookingModel: find({status: 'pending'}).populate('userId').populate('roomId')
    BookingModel-->>BookingController: List of pending bookings
    BookingController-->>API: Pending bookings list
    API-->>Frontend: Display pending requests

    Approver->>Frontend: Click "Approve" on a booking
    Frontend->>API: PATCH /api/bookings/:id/approve
    API->>BookingController: approveBooking(id)
    BookingController->>BookingModel: findById(id)

    alt Booking not found
        BookingModel-->>BookingController: null
        BookingController-->>API: 404 Not found
        API-->>Frontend: Error: Booking not found
    else Booking found
        BookingController->>BookingModel: status = 'approved', save()
        BookingModel-->>BookingController: Updated booking
        BookingController->>NotificationModel: create({
            userId: booking.userId,
            type: 'approval',
            title: 'Booking Approved',
            message: 'Your booking for [Room] on [Date] has been approved'
        })
        NotificationModel-->>BookingController: Notification created
        BookingController-->>API: {booking, message: 'Approved'}
        API-->>Frontend: Success: Booking approved
        Frontend-->>Approver: Show success toast & refresh list
    end
```

---

## Scenario 4: Reject a Booking

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#EF4444', 'primaryTextColor': '#fff', 'primaryBorderColor': '#DC2626'}}}%%
sequenceDiagram
    actor Approver
    participant Frontend
    participant API
    participant BookingController
    participant BookingModel
    participant NotificationModel

    Approver->>Frontend: Click "Reject" on a booking
    Frontend->>Approver: Enter rejection reason (optional)
    Approver->>Frontend: Confirm rejection
    Frontend->>API: PATCH /api/bookings/:id/reject {remarks: 'Room under maintenance'}
    API->>BookingController: rejectBooking(id, remarks)
    BookingController->>BookingModel: findById(id)

    BookingController->>BookingModel: status = 'rejected', remarks = remarks, save()
    BookingModel-->>BookingController: Updated booking
    BookingController->>NotificationModel: create({
        userId: booking.userId,
        type: 'rejection',
        title: 'Booking Rejected',
        message: 'Your booking for [Room] has been rejected. Reason: [remarks]'
    })
    NotificationModel-->>BookingController: Notification created
    BookingController-->>API: {booking, message: 'Rejected'}
    API-->>Frontend: Success: Booking rejected
    Frontend-->>Approver: Show success toast & refresh list
```

---

## Scenario 5: Room Maintenance with Reallocation

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#8B5CF6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#7C3AED'}}}%%
sequenceDiagram
    actor Admin
    participant Frontend
    participant API
    participant RoomController
    participant RoomModel
    participant BookingModel

    Admin->>Frontend: Navigate to Manage Rooms
    Frontend->>API: GET /api/rooms
    API-->>Frontend: All rooms list
    Frontend-->>Admin: Display rooms

    Admin->>Frontend: Click "Toggle Status" (Power icon) on a room
    Frontend->>Admin: Confirm: "Set [Room] to Maintenance?"
    Admin->>Frontend: Confirm
    Frontend->>API: PATCH /api/rooms/:id/status {status: 'maintenance'}
    API->>RoomController: toggleRoomStatus(id, 'maintenance')
    RoomController->>RoomModel: findById(id)
    RoomModel-->>RoomController: Room object
    RoomController->>RoomModel: status = 'maintenance', save()
    RoomModel-->>RoomController: Updated room

    RoomController->>BookingModel: find({
        roomId: id,
        date: {$gte: today},
        status: {$in: ['pending', 'approved']}
    }).populate('userId')
    BookingModel-->>RoomController: List of affected bookings

    RoomController->>RoomModel: find({
        _id: {$ne: id},
        status: 'available',
        capacity: {$gte: room.capacity}
    }).sort({capacity: 1})
    RoomModel-->>RoomController: Alternative available rooms

    RoomController-->>API: {room, affectedBookings, alternativeRooms}
    API-->>Frontend: Show popup with affected bookings

    Frontend-->>Admin: Display "Bookings in Queue" popup
    Note over Admin: List shows: Requestor, Date/Time, Status
    Note over Admin: Dropdown shows alternative rooms

    alt Alternative rooms available
        Admin->>Frontend: Select alternative room from dropdown
        Admin->>Frontend: Click "Reallocate & Notify"
        Frontend->>Admin: Confirm reallocation
        Frontend-->>Admin: Show success & close popup
    else No alternatives
        Admin->>Frontend: Click "Close"
        Frontend-->>Admin: Close popup
    end
```

---

## Scenario 6: Search & Filter Rooms (Requester)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#06B6D4', 'primaryTextColor': '#fff', 'primaryBorderColor': '#0891B2'}}}%%
sequenceDiagram
    actor Requester
    participant Frontend
    participant API
    participant RoomController
    participant RoomModel
    participant BookingModel

    Requester->>Frontend: Navigate to Search Rooms
    Frontend->>Frontend: Set default filters (today's date, current time onwards)

    Requester->>Frontend: Set filters (date, capacity, facilities)
    Frontend->>API: GET /api/rooms?status=available&minCapacity=X&date=Y
    API->>RoomController: getAllRooms({status, minCapacity})
    RoomController->>RoomModel: find({status: 'available', capacity: {$gte: minCapacity}})
    RoomModel-->>RoomController: Matching rooms

    loop For each room
        RoomController->>BookingModel: findOne({
            roomId: room._id,
            date: filterDate,
            status: {$in: ['pending', 'approved']},
            $or: [
                {startTime: {$lt: endTime}, endTime: {$gt: startTime}}
            ]
        })
        BookingModel-->>RoomController: Conflicting booking or null
        Note over RoomController: Mark room as unavailable if conflict found
    end

    RoomController-->>API: Rooms with availability status
    API-->>Frontend: Filtered rooms
    Frontend-->>Requester: Display available rooms with time slots
```

---

## Scenario 7: View Dashboard (Admin)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#EC4899', 'primaryTextColor': '#fff', 'primaryBorderColor': '#DB2777'}}}%%
sequenceDiagram
    actor Admin
    participant Frontend
    participant API
    participant DashboardController
    participant UserModel
    participant RoomModel
    participant BookingModel

    Admin->>Frontend: Navigate to Dashboard
    Frontend->>API: GET /api/dashboard (or aggregated calls)
    API->>DashboardController: getStats()

    par Parallel queries
        DashboardController->>UserModel: countDocuments({role: 'requester', status: 'active'})
        UserModel-->>DashboardController: Total requesters
        DashboardController->>UserModel: countDocuments({role: 'approver', status: 'active'})
        UserModel-->>DashboardController: Total approvers
        DashboardController->>RoomModel: countDocuments({})
        RoomModel-->>DashboardController: Total rooms
        DashboardController->>RoomModel: countDocuments({status: 'maintenance'})
        RoomModel-->>DashboardController: Rooms in maintenance
        DashboardController->>BookingModel: countDocuments({status: 'pending'})
        BookingModel-->>DashboardController: Pending bookings
        DashboardController->>BookingModel: countDocuments({status: 'approved', date: {$gte: today}})
        BookingModel-->>DashboardController: Today's approved bookings
        DashboardController->>BookingModel: aggregate([
            {$group: {_id: null, total: {$sum: 1}}}
        ])
        BookingModel-->>DashboardController: Total bookings this month
    end

    DashboardController-->>API: {stats object}
    API-->>Frontend: Dashboard data
    Frontend-->>Admin: Display stats cards & charts
```

---

## Scenario 8: Notification System

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#6366F1', 'primaryTextColor': '#fff', 'primaryBorderColor': '#4F46E5'}}}%%
sequenceDiagram
    participant System
    participant NotificationModel
    participant Frontend
    actor User

    Note over System: Trigger: Booking status change
        System->>NotificationModel: create({
            userId: booking.userId,
            type: 'approval'|'rejection',
            title: 'Booking [Approved/Rejected]',
            message: '...',
            relatedBookingId: booking._id
        })
        NotificationModel-->>System: Notification saved

    loop Poll every 30 seconds (or WebSocket/SSE)
        Frontend->>API: GET /api/notifications?unread=true
        API-->>Frontend: Unread notifications count
        Frontend->>User: Update notification bell badge
    end

    User->>Frontend: Click notification bell
    Frontend->>API: GET /api/notifications
    API-->>Frontend: All notifications (read & unread)
    Frontend-->>User: Show notifications panel

    User->>Frontend: Click "Mark as Read" on a notification
    Frontend->>API: PATCH /api/notifications/:id/read
    API->>NotificationModel: isRead = true, save()
    NotificationModel-->>API: Updated notification
    API-->>Frontend: Success
```
