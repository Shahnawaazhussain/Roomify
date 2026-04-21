# UML Diagrams - Room & Lab Booking System

This folder contains all UML diagrams for the Room & Lab Booking System project.

## Available Diagrams

| Diagram | File | Description |
|---------|------|-------------|
| **Use Case** | `use-case-diagram.md` | Actors, use cases, and relationships |
| **Class** | `class-diagram.md` | Classes, attributes, methods, and relationships |
| **Sequence** | `sequence-diagram.md` | 8 interaction scenarios with timing order |
| **Activity** | `activity-diagram.md` | 7 workflow/process diagrams |
| **State** | `state-diagram.md` | 5 state machine diagrams |
| **Component** | `component-diagram.md` | 6 architecture/component views |

---

## Quick Reference

### Use Case Diagram
- **4 Actors**: Admin, Approver, Requester, System
- **23 Use Cases** covering all system functionality
- Shows relationships: `<<include>>`, `<<extend>>`

### Class Diagram
- **4 Main Classes**: User, Room, Booking, Notification
- **4 Enums**: UserRole, UserStatus, RoomStatus, BookingStatus
- **Relationships**: 1:N, N:1, N:1 (optional)

### Sequence Diagram - 8 Scenarios
1. User Login
2. Book a Room
3. Approve a Booking
4. Reject a Booking
5. Room Maintenance with Reallocation
6. Search & Filter Rooms
7. View Dashboard
8. Notification System

### Activity Diagram - 7 Flows
1. User Login Flow
2. Room Booking Flow (Requester)
3. Approve/Reject Booking Flow (Approver)
4. Room Maintenance Toggle Flow (Admin)
5. Search & Filter Rooms Flow
6. User Management Flow (Admin)
7. View Room Schedule Flow

### State Diagram - 5 State Machines
1. Booking Lifecycle (Created → Pending → Approved/Rejected → Completed)
2. Room Status Lifecycle (Available ↔ Maintenance)
3. User Account States (Active ↔ Blocked)
4. Notification States (Unread → Read → Archived)
5. Complete System State Overview

### Component Diagram - 6 Views
1. High-Level Architecture (C4)
2. Backend Components (Routes → Controllers → Models)
3. Frontend Components (Pages, Components, Services)
4. Data Flow Architecture
5. Module Structure (project tree)
6. Deployment Architecture

---

## Viewing the Diagrams

### Option 1: VS Code + Markdown Preview
1. Install "Markdown Preview Mermaid Support" extension
2. Open any `.md` file
3. Press `Ctrl+Shift+P` → "Markdown: Open Preview"

### Option 2: Mermaid Live Editor
1. Go to https://mermaid.live
2. Copy-paste any diagram code
3. View rendered diagram

### Option 3: Generate Images
```bash
# Using mermaid-cli
npx @mermaid-js/mermaid-cli -i use-case-diagram.md -o use-case-diagram.svg
```

### Option 4: Docsify with Mermaid
Use [docsify](https://docsify.js.org/) with mermaid plugin to serve these as a website.

---

## Diagram Conventions Used

### Colors
- **Blue** (`#3B82F6`) - Primary actions, Admin flows
- **Green** (`#10B981`) - Success states, Approve actions
- **Yellow** (`#F59E0B`) - Warning states, Approver flows
- **Red** (`#EF4444`) - Error states, Reject actions
- **Purple** (`#8B5CF6`) - Maintenance flows
- **Cyan** (`#06B6D4`) - Search/Query flows
- **Pink** (`#EC4899`) - Dashboard/Statistics

### Shapes
- `([(shape)])` - Rounded rectangle (start/end)
- `[[shape]]` - Rectangle (process)
- `{[[shape]]}` - Diamond (decision)
- `(())` - Circle (actor in use case)
- `((System))` - Double circle (external system)

### Lines
- `--> ` Solid line with arrow (flow)
- `-.->` Dashed line with arrow (include/extend)
- `-->` Solid line without arrow (association)
- `..>` Dashed line with open arrow (realization)
