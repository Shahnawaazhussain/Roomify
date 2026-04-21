# Activity Diagram

## Room & Lab Booking System

---

## Activity 1: User Login Flow

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#3B82F6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#1D4ED8'}}}%%
flowchart TD
    START([Start]) --> INPUT_CREDENTIALS[Enter Email & Password]
    INPUT_CREDENTIALS --> VALIDATE_INPUT{Validate Input?}
    VALIDATE_INPUT -->|Invalid| SHOW_ERROR1[Show: Email & Password required]
    SHOW_ERROR1 --> INPUT_CREDENTIALS
    VALIDATE_INPUT -->|Valid| CALL_API[Call POST /api/auth/login]
    CALL_API --> CHECK_AUTH{Credentials Valid?}
    CHECK_AUTH -->|No| SHOW_ERROR2[Show: Invalid credentials]
    SHOW_ERROR2 --> INPUT_CREDENTIALS
    CHECK_AUTH -->|Yes| CHECK_STATUS{User Status?}
    CHECK_STATUS -->|Blocked| SHOW_ERROR3[Show: Account blocked. Contact Admin]
    SHOW_ERROR3 --> END1([End])
    CHECK_STATUS -->|Active| STORE_TOKEN[Store JWT in localStorage]
    STORE_TOKEN --> ROUTE_DASHBOARD[Route to Dashboard]
    ROUTE_DASHBOARD --> CHECK_ROLE{Role?}
    CHECK_ROLE -->|admin| ADMIN_DASH[Admin Dashboard]
    CHECK_ROLE -->|approver| APPROVER_DASH[Approver Dashboard]
    CHECK_ROLE -->|requester| REQUESTER_DASH[Requester Dashboard]
    ADMIN_DASH --> END2([End])
    APPROVER_DASH --> END2
    REQUESTER_DASH --> END2
    END1([End])
    END2([End])
```

---

## Activity 2: Room Booking Flow (Requester)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#10B981', 'primaryTextColor': '#fff', 'primaryBorderColor': '#047857'}}}%%
flowchart TD
    START([Start]) --> GO_SEARCH[Go to Search Rooms]
    GO_SEARCH --> SELECT_DATE[Select Date]
    SELECT_DATE --> SELECT_TIME[Select Time Slot]
    SELECT_TIME --> ENTER_CAPACITY[Enter Min Capacity]
    ENTER_CAPACITY --> CLICK_SEARCH[Click Search]
    CLICK_SEARCH --> FETCH_ROOMS[Fetch Available Rooms]
    FETCH_ROOMS --> CHECK_ROOMS{Available Rooms Found?}
    CHECK_ROOMS -->|No| SHOW_MSG1[Show: No rooms available for selected criteria]
    SHOW_MSG1 --> ADJUST_FILTERS[Adjust Filters?]
    ADJUST_FILTERS -->|Yes| SELECT_DATE
    ADJUST_FILTERS -->|No| END1([End])
    CHECK_ROOMS -->|Yes| DISPLAY_ROOMS[Display Available Rooms]
    DISPLAY_ROOMS --> SELECT_ROOM[Select a Room]
    SELECT_ROOM --> ENTER_PURPOSE[Enter Purpose]
    ENTER_PURPOSE --> CLICK_BOOK[Click Book Now]
    CLICK_BOOK --> API_CALL[Call POST /api/bookings]
    API_CALL --> CHECK_AVAIL{Check Availability?}
    CHECK_AVAIL -->|Conflict| SHOW_CONFLICT[Show: Room not available at this time]
    SHOW_CONFLICT --> SELECT_DIFF_TIME[Try Different Time?]
    SELECT_DIFF_TIME -->|Yes| SELECT_TIME
    SELECT_DIFF_TIME -->|No| END2([End])
    CHECK_AVAIL -->|Available| CREATE_BOOKING[Create Booking with Status: Pending]
    CREATE_BOOKING --> NOTIFY_APPROVER[Notify Approvers]
    NOTIFY_APPROVER --> SHOW_SUCCESS[Show: Booking Created Successfully]
    SHOW_SUCCESS --> GO_MYBOOKINGS[Go to My Bookings?]
    GO_MYBOOKINGS -->|Yes| VIEW_MYBOOK[View My Bookings]
    VIEW_MYBOOK --> END3([End])
    GO_MYBOOKINGS -->|No| END3
    END1([End])
    END2([End])
    END3([End])
```

---

## Activity 3: Approve/Reject Booking Flow (Approver)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#F59E0B', 'primaryTextColor': '#fff', 'primaryBorderColor': '#D97706'}}}%%
flowchart TD
    START([Start]) --> GO_REQUESTS[Go to Booking Requests]
    GO_REQUESTS --> FETCH_PENDING[Fetch Pending Bookings]
    FETCH_PENDING --> DISPLAY_LIST[Display Pending Bookings List]
    DISPLAY_LIST --> SELECT_BOOKING[Select a Booking]
    SELECT_BOOKING --> VIEW_DETAILS[View Booking Details]
    VIEW_DETAILS --> DECISION{Decision?}
    DECISION -->|Approve| CLICK_APPROVE[Click Approve]
    CLICK_APPROVE --> UPDATE_STATUS1[Update Status: Approved]
    UPDATE_STATUS1 --> NOTIFY_REQUESTER1[Send Notification to Requester]
    NOTIFY_REQUESTER1 --> SHOW_SUCCESS1[Show: Booking Approved]
    SHOW_SUCCESS1 --> REFRESH_LIST[Refresh List]
    REFRESH_LIST --> MORE_PENDING{More Pending?}
    MORE_PENDING -->|Yes| SELECT_BOOKING
    MORE_PENDING -->|No| END1([End])
    DECISION -->|Reject| CLICK_REJECT[Click Reject]
    CLICK_REJECT --> ENTER_REASON[Enter Rejection Reason]
    ENTER_REASON --> UPDATE_STATUS2[Update Status: Rejected]
    UPDATE_STATUS2 --> NOTIFY_REQUESTER2[Send Notification to Requester with Reason]
    NOTIFY_REQUESTER2 --> SHOW_SUCCESS2[Show: Booking Rejected]
    SHOW_SUCCESS2 --> REFRESH_LIST
    DECISION -->|View Only| CLOSE_DETAILS[Close Details Modal]
    CLOSE_DETAILS --> DISPLAY_LIST
```

---

## Activity 4: Room Maintenance Toggle Flow (Admin)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#EF4444', 'primaryTextColor': '#fff', 'primaryBorderColor': '#DC2626'}}}%%
flowchart TD
    START([Start]) --> GO_MANAGE_ROOMS[Go to Manage Rooms]
    GO_MANAGE_ROOMS --> SELECT_ROOM_ACTION[Select Room Action]
    SELECT_ROOM_ACTION --> TOGGLE_STATUS[Click Toggle Status Icon]
    TOGGLE_STATUS --> CONFIRM{Confirm Action?}
    CONFIRM -->|Cancel| END1([End])
    CONFIRM -->|Confirm| SET_MAINTENANCE[Set Room to Maintenance]
    SET_MAINTENANCE --> CHECK_FUTURE[Check Future Bookings on Room]
    CHECK_FUTURE --> AFFECTED{Affected Bookings Found?}
    AFFECTED -->|Yes| SHOW_POPUP[Show Popup: Bookings in Queue]
    SHOW_POPUP --> DISPLAY_BOOKINGS[List Affected Bookings]
    DISPLAY_BOOKINGS --> CHECK_ALTERNATIVES{Available Alternative Rooms?}
    CHECK_ALTERNATIVES -->|Yes| SHOW_DROPDOWN[Show Room Selection Dropdown]
    SHOW_DROPDOWN --> SELECT_ALT[Select Alternative Room]
    SELECT_ALT --> CLICK_REALLOCATE[Click Reallocate & Notify]
    CLICK_REALLOCATE --> RELOCATE[Update Bookings with New Room]
    RELOCATE --> NOTIFY_ALL[Send Notification to All Requestors]
    NOTIFY_ALL --> SUCCESS_MSG[Show: Bookings Reallocated]
    SUCCESS_MSG --> CLOSE_POPUP[Close Popup]
    CLOSE_POPUP --> REFRESH_ROOMS[Refresh Room List]
    REFRESH_ROOMS --> END2([End])
    CHECK_ALTERNATIVES -->|No| SHOW_WARNING[Show: No alternative rooms available]
    SHOW_WARNING --> CLICK_CONFIRM[Click Confirm Anyway]
    CLICK_CONFIRM --> CONFIRM_MAINTENANCE[Room goes to Maintenance without Reallocation]
    CONFIRM_MAINTENANCE --> REFRESH_ROOMS
    AFFECTED -->|No| UPDATE_DIRECT[Update Room Status: Maintenance]
    UPDATE_DIRECT --> SUCCESS_MSG2[Show: Room set to Maintenance]
    SUCCESS_MSG2 --> REFRESH_ROOMS
    END1([End])
    END2([End])
```

---

## Activity 5: Search & Filter Rooms Flow (Requester)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#06B6D4', 'primaryTextColor': '#fff', 'primaryBorderColor': '#0891B2'}}}%%
flowchart TD
    START([Start]) --> GO_SEARCH[Go to Search Rooms]
    GO_SEARCH --> SET_DEFAULTS[Set Default: Today's Date, Current Time+]
    SET_DEFAULTS --> APPLY_FILTERS[Apply Filters]
    APPLY_FILTERS --> FETCH_ROOMS[Fetch Rooms with Filters]
    FETCH_ROOMS --> CHECK_CONFLICTS{Check Time Conflicts}
    CHECK_CONFLICTS -->|For Each Room| QUERY_BOOKINGS[Query Bookings for Date+Time]
    QUERY_BOOKINGS --> TIME_CONFLICT{Time Overlap?}
    TIME_CONFLICT -->|Yes| MARK_UNAVAILABLE[Mark Room: Unavailable]
    MARK_UNAVAILABLE --> NEXT_ROOM[Next Room]
    TIME_CONFLICT -->|No| MARK_AVAILABLE[Mark Room: Available]
    MARK_AVAILABLE --> NEXT_ROOM
    NEXT_ROOM --> MORE_ROOMS{More Rooms?}
    MORE_ROOMS -->|Yes| QUERY_BOOKINGS
    MORE_ROOMS -->|No| DISPLAY_RESULTS[Display Results]
    DISPLAY_RESULTS --> SHOW_COUNT{Rooms Available?}
    SHOW_COUNT -->|0| NO_RESULTS[Show: No rooms match your criteria]
    NO_RESULTS --> MODIFY_SEARCH[Modify Search?]
    MODIFY_SEARCH -->|Yes| APPLY_FILTERS
    MODIFY_SEARCH -->|No| END1([End])
    SHOW_COUNT -->|>0| SHOW_ROOM_CARDS[Show Room Cards with Time Slots]
    SHOW_ROOM_CARDS --> SELECT_ROOM[Select Room]
    SELECT_ROOM --> VIEW_SLOTS[View Available Time Slots]
    VIEW_SLOTS --> SLOT_SELECTION[Select Time Slot]
    SLOT_SELECTION --> END2([End])
```

---

## Activity 6: User Management Flow (Admin)

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#8B5CF6', 'primaryTextColor': '#fff', 'primaryBorderColor': '#7C3AED'}}}%%
flowchart TD
    START([Start]) --> GO_MANAGE_USERS[Go to Manage Users]
    GO_MANAGE_USERS --> FETCH_USERS[Fetch All Users]
    FETCH_USERS --> DISPLAY_TABLE[Display Users Table]
    DISPLAY_TABLE --> SELECT_ACTION{Choose Action?}
    SELECT_ACTION -->|Add| CLICK_ADD[Click Add User]
    CLICK_ADD --> FILL_FORM[Fill User Form]
    FILL_FORM --> VALIDATE_FORM{Valid?}
    VALIDATE_FORM -->|No| SHOW_FORM_ERROR[Show Validation Error]
    SHOW_FORM_ERROR --> FILL_FORM
    VALIDATE_FORM -->|Yes| SUBMIT_USER[Submit]
    SUBMIT_USER --> CHECK_EMAIL{Email Exists?}
    CHECK_EMAIL -->|Yes| SHOW_DUP_ERROR[Show: Email already exists]
    SHOW_DUP_ERROR --> FILL_FORM
    CHECK_EMAIL -->|No| CHECK_EMPID{Employee ID Exists?}
    CHECK_EMPID -->|Yes| SHOW_EMPID_ERROR[Show: Employee ID already exists]
    SHOW_EMPID_ERROR --> FILL_FORM
    CHECK_EMPID -->|No| SAVE_USER[Save User]
    SAVE_USER --> SHOW_ADD_SUCCESS[Show: User created]
    SHOW_ADD_SUCCESS --> DISPLAY_TABLE
    SELECT_ACTION -->|Edit| CLICK_EDIT[Click Edit]
    CLICK_EDIT --> EDIT_FORM[Edit User Form]
    EDIT_FORM --> SUBMIT_EDIT[Submit Changes]
    SUBMIT_EDIT --> CHECK_EMAIL2{Email Changed?}
    CHECK_EMAIL2 -->|Yes| CHECK_EMAIL
    CHECK_EMAIL2 -->|No| SAVE_EDIT[Save Changes]
    SAVE_EDIT --> SHOW_EDIT_SUCCESS[Show: User updated]
    SHOW_EDIT_SUCCESS --> DISPLAY_TABLE
    SELECT_ACTION -->|Delete| CLICK_DELETE[Click Delete]
    CLICK_DELETE --> CONFIRM_DELETE{Confirm?}
    CONFIRM_DELETE -->|No| DISPLAY_TABLE
    CONFIRM_DELETE -->|Yes| DELETE_USER[Delete User]
    DELETE_USER --> CHECK_BOOKINGS{Has Active Bookings?}
    CHECK_BOOKINGS -->|Yes| WARN_BOOKINGS[Warn: User has active bookings]
    WARN_BOOKINGS --> FORCE_DELETE{Force Delete?}
    FORCE_DELETE -->|No| DISPLAY_TABLE
    FORCE_DELETE -->|Yes| REMOVE_BOOKINGS[Cancel User's Bookings]
    REMOVE_BOOKINGS --> DELETE_USER2[Delete User]
    DELETE_USER2 --> SHOW_DELETE_SUCCESS[Show: User deleted]
    SHOW_DELETE_SUCCESS --> DISPLAY_TABLE
    CHECK_BOOKINGS -->|No| DELETE_USER2
```

---

## Activity 7: View Room Schedule Flow

```mermaid
%%{init: {'theme': 'default', 'themeVariables': {'primaryColor': '#EC4899', 'primaryTextColor': '#fff', 'primaryBorderColor': '#DB2777'}}}%%
flowchart TD
    START([Start]) --> GO_SCHEDULE[Go to Schedule View]
    GO_SCHEDULE --> SELECT_ROOM[Select Room]
    SELECT_ROOM --> SELECT_VIEW[View by: Day / Week / Month]
    SELECT_VIEW --> FETCH_BOOKINGS[Fetch Bookings for Room & Period]
    FETCH_BOOKINGS --> DISPLAY_CALENDAR[Display Calendar View]
    DISPLAY_CALENDAR --> VIEW_SLOT[View Time Slot]
    VIEW_SLOT --> SHOW_DETAILS[Show Booking Details]
    SHOW_DETAILS --> CHECK_STATUS{Status?}
    CHECK_STATUS -->|Pending| SHOW_PENDING[Show: Pending Approval]
    CHECK_STATUS -->|Approved| SHOW_APPROVED[Show: Approved - Requestor Name]
    CHECK_STATUS -->|Rejected| SHOW_REJECTED[Show: Rejected - Reason]
    SHOW_PENDING --> END1([End])
    SHOW_APPROVED --> END1
    SHOW_REJECTED --> END1
```
