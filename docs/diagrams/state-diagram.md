# State Diagram

## Room & Lab Booking System

---

## State Diagram 1: Booking Lifecycle

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#3B82F6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#1D4ED8'}}}%%
stateDiagram-v2
    direction TB

    [*] --> Created: Requester submits booking

    Created --> Pending: System saves booking

    Pending --> Approved: Approver approves
    Pending --> Rejected: Approver rejects
    Pending --> Cancelled: Requester cancels
    Pending --> Expired: System auto-rejects (past date)

    Approved --> Active: Start time reached
    Approved --> Cancelled: Requester cancels
    Approved --> Rejected: Admin/Approver rejects (exceptional)

    Active --> Completed: End time reached
    Active --> Cancelled: Requester cancels (early)
    Active --> Rejected: Admin/Approver rejects (exceptional)

    Completed --> [*]: Booking archived

    Cancelled --> [*]: Booking archived
    Rejected --> [*]: Booking archived
    Expired --> [*]: Booking archived

    note right of Pending
        Booking is waiting for
        Approver decision
    end note

    note right of Approved
        Booking is confirmed
        Room is allocated
    end note

    note right of Active
        Currently in session
        Time is between start and end
    end note

    note right of Completed
        Booking finished
        Successfully served
    end note
```

---

## State Diagram 2: Room Status Lifecycle

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#10B981', 'primaryTextColor': '#fff', 'primaryBorderColor': '#047857'}}}%%
stateDiagram-v2
    direction TB

    [*] --> Available: System initialized

    Available --> Booked: First booking created
    Available --> Maintenance: Admin toggles

    Booked --> Available: All bookings ended/cancelled
    Booked --> Maintenance: Admin toggles

    Maintenance --> Available: Admin toggles back
    Maintenance --> Booked: Admin toggles (rare)

    note right of Available
        Room is open for
        new bookings
    end note

    note right of Booked
        Has at least one
        pending/approved booking
    end note

    note right of Maintenance
        Room under repair/ maintenance
        No new bookings accepted
    end note

    state Maintenance {
        direction LR
        [*] --> MaintenanceStart
        MaintenanceStart --> MaintenanceActive: Room unavailable
        MaintenanceActive --> MaintenanceEnd: Admin enables
        MaintenanceEnd --> [*]
    }
```

---

## State Diagram 3: User Account States

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#F59E0B', 'primaryTextColor': '#fff', 'primaryBorderColor': '#D97706'}}}%%
stateDiagram-v2
    direction TB

    [*] --> Active: Admin creates user

    Active --> Active: Normal operation
    Active --> Blocked: Admin blocks user

    Blocked --> Active: Admin unblocks
    Blocked --> Blocked: Failed login attempts (track)

    note right of Active
        User can login and
        perform role actions
    end note

    note right of Blocked
        User cannot login
        Existing bookings remain
    end note
```

---

## State Diagram 4: Notification States

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#EF4444', 'primaryTextColor': '#fff', 'primaryBorderColor': '#DC2626'}}}%%
stateDiagram-v2
    direction TB

    [*] --> Unread: System creates notification

    Unread --> Read: User clicks notification
    Unread --> Deleted: User deletes notification

    Read --> Unread: Admin/system re-notifies
    Read --> Archived: Auto-archive after 30 days

    Deleted --> [*]: Notification removed

    note right of Unread
        Bell icon shows
        unread count
    end note

    note right of Read
        User has viewed
        the notification
    end note

    state Unread {
        direction LR
        [*] --> UnreadNew
        UnreadNew --> Unread: Notification displayed
        Unread --> [*]
    }
```

---

## State Diagram 5: Complete System State Overview

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#8B5CF6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#7C3AED'}}}%%
stateDiagram-v2
    direction TB

    %% Main system states
    state System {
        direction LR

        state Booking_Process {
            direction TB
            [*] --> RequestSubmitted
            RequestSubmitted --> AwaitingApproval: Validated
            AwaitingApproval --> Approved: Approver approves
            AwaitingApproval --> Rejected: Approver rejects
            AwaitingApproval --> CancelledByUser: Requester cancels
            AwaitingApproval --> AutoExpired: Past booking date
            Approved --> InProgress: Start time reached
            InProgress --> Completed: End time reached
            Completed --> [*]: Archived
            Rejected --> [*]: Archived
            CancelledByUser --> [*]: Archived
            AutoExpired --> [*]: Archived
        }

        state Room_State {
            direction TB
            [*] --> RoomAvailable
            RoomAvailable --> RoomBooked: Booking approved
            RoomBooked --> RoomAvailable: All bookings ended
            RoomAvailable --> RoomMaintenance: Admin toggles
            RoomBooked --> RoomMaintenance: Admin toggles
            RoomMaintenance --> RoomAvailable: Admin toggles
        }

        state User_State {
            direction TB
            [*] --> UserActive
            UserActive --> UserBlocked: Admin blocks
            UserBlocked --> UserActive: Admin unblocks
        }

        state Notification_State {
            direction TB
            [*] --> NotifUnread
            NotifUnread --> NotifRead: User views
            NotifUnread --> NotifDeleted: User deletes
            NotifRead --> NotifArchived: Auto-archive
        }
    }

    %% Cross-state interactions
    RequestSubmitted --> RoomAvailable: Check availability
    Approved --> RoomBooked: Allocate room
    RoomMaintenance --> AwaitingApproval: Alert affected bookings
    CancelledByUser --> RoomAvailable: Release room
    Completed --> RoomAvailable: Release room
</style>
```

---

## State Transition Tables

### Booking State Transitions

| Current State | Event | Next State | Action |
|---------------|-------|------------|--------|
| (start) | Requester submits | Created | Create booking record |
| Created | System validates | Pending | Set status = pending |
| Pending | Approver approves | Approved | Notify requester |
| Pending | Approver rejects | Rejected | Notify with reason |
| Pending | Requester cancels | Cancelled | Notify approver |
| Pending | Date passes | Expired | Auto-cancel |
| Approved | Start time reached | Active | Room allocated |
| Active | End time reached | Completed | Archive booking |
| Active | Requester cancels | Cancelled | Release room |
| Approved/Active | Admin rejects | Rejected | Notify with reason |

### Room State Transitions

| Current State | Event | Next State | Action |
|---------------|-------|------------|--------|
| (start) | Room created | Available | Set status = available |
| Available | Booking approved | Booked | Increment booking count |
| Available | Admin toggles | Maintenance | Check affected bookings |
| Booked | All bookings end | Available | Decrement booking count |
| Booked | Admin toggles | Maintenance | Reallocate or warn |
| Maintenance | Admin toggles | Available | Room restored |

### User State Transitions

| Current State | Event | Next State | Action |
|---------------|-------|------------|--------|
| (start) | Admin creates | Active | Set role, status |
| Active | Admin blocks | Blocked | Invalidate sessions |
| Blocked | Admin unblocks | Active | Restore access |
