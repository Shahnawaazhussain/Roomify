# Class Diagram

## Room & Lab Booking System

```mermaid
%%{init: {'theme': 'default', 'themeVariables': { 'primaryColor': '#10B981', 'primaryTextColor': '#fff', 'primaryBorderColor': '#047857'}}}%%
classDiagram
    direction TB

    %% ============ USER CLASS ============
    class User {
        -String employeeId
        -String name
        -String email
        -String password
        -Enum role
        -Enum status
        -DateTime createdAt
        -DateTime updatedAt
        +comparePassword(password) Boolean
    }

    %% ============ ROOM CLASS ============
    class Room {
        -ObjectId _id
        -String roomId
        -String name
        -String building
        -String floor
        -String roomCode
        -Number capacity
        -Array~String~ facilities
        -Enum status
        -DateTime createdAt
        -DateTime updatedAt
        +generateRoomId() String
    }

    %% ============ BOOKING CLASS ============
    class Booking {
        -ObjectId _id
        -String bookingId
        -ObjectId userId
        -ObjectId roomId
        -Date date
        -String startTime
        -String endTime
        -String purpose
        -Enum status
        -String remarks
        -DateTime createdAt
        -DateTime updatedAt
        +checkConflicts() Boolean
    }

    %% ============ NOTIFICATION CLASS ============
    class Notification {
        -ObjectId _id
        -ObjectId userId
        -Enum type
        -String title
        -String message
        -Boolean isRead
        -ObjectId relatedBookingId
        -DateTime createdAt
        +markAsRead() void
    }

    %% ============ RELATIONSHIPS ============

    %% User -> Booking (1:N)
    User "1" --> "*" Booking : makes

    %% Room -> Booking (1:N)
    Room "1" --> "*" Booking : has

    %% User -> Notification (1:N)
    User "1" --> "*" Notification : receives

    %% Booking -> User (N:1)
    Booking "*" --> "1" User : belongs to

    %% Booking -> Room (N:1)
    Booking "*" --> "1" Room : assigned to

    %% Notification -> Booking (N:1) optional
    Notification "*" o-- "0..1" Booking : relates to

    %% ============ ENUMS ============
    class UserRole {
        <<enumeration>>
        admin
        approver
        requester
    }

    class UserStatus {
        <<enumeration>>
        active
        blocked
    }

    class RoomStatus {
        <<enumeration>>
        available
        maintenance
    }

    class BookingStatus {
        <<enumeration>>
        pending
        approved
        rejected
    }

    class NotificationType {
        <<enumeration>>
        approval
        rejection
        reminder
        room_maintenance
    }

    %% ============ ENUM ASSOCIATIONS ============
    User ..> UserRole : <<uses>>
    User ..> UserStatus : <<uses>>
    Room ..> RoomStatus : <<uses>>
    Booking ..> BookingStatus : <<uses>>
    Notification ..> NotificationType : <<uses>>
</style>
```

### Class Details

#### User Class
| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| employeeId | String | Required, Unique | Employee identifier |
| name | String | Required, Max 100 | Full name |
| email | String | Required, Unique | Email address |
| password | String | Required, Min 6 chars | Hashed password |
| role | Enum | admin/approver/requester | User role |
| status | Enum | active/blocked | Account status |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

#### Room Class
| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Auto | MongoDB ID |
| roomId | String | Auto, Unique | Generated (e.g., AFF101) |
| name | String | Required, Unique | Room display name |
| building | String | Optional | Building name |
| floor | String | Optional | Floor/Level |
| roomCode | String | Optional | Room number/code |
| capacity | Number | Required | Max occupants |
| facilities | Array | Optional | Features list |
| status | Enum | available/maintenance | Current status |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

#### Booking Class
| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Auto | MongoDB ID |
| bookingId | String | Auto, Unique | Display ID (BK-00001) |
| userId | ObjectId | Required | Reference to User |
| roomId | ObjectId | Required | Reference to Room |
| date | Date | Required | Booking date |
| startTime | String | Required | Start time (HH:MM) |
| endTime | String | Required | End time (HH:MM) |
| purpose | String | Required, Max 500 | Reason for booking |
| status | Enum | pending/approved/rejected | Booking status |
| remarks | String | Optional, Max 500 | Rejection reason |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

**Index:** `roomId + date + startTime + endTime` (to prevent conflicts)

#### Notification Class
| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Auto | MongoDB ID |
| userId | ObjectId | Required | Reference to User |
| type | Enum | approval/rejection/reminder/room_maintenance | Notification type |
| title | String | Required | Short title |
| message | String | Required | Full message |
| isRead | Boolean | Default: false | Read status |
| relatedBookingId | ObjectId | Optional | Related booking |
| createdAt | DateTime | Auto | Creation timestamp |

### Relationships Summary

| Relationship | Type | Description |
|--------------|------|-------------|
| User → Booking | 1:N | One user can make many bookings |
| Room → Booking | 1:N | One room can have many bookings |
| Booking → User | N:1 | Many bookings belong to one user |
| Booking → Room | N:1 | Many bookings reference one room |
| User → Notification | 1:N | One user receives many notifications |
| Notification → Booking | N:1 (optional) | Notifications reference bookings |
