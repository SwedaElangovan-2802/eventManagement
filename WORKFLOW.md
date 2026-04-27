# College Event Management System Workflow

## 1. Authentication & Roles
*   **Admin**: Registers manually or seeds data. Creates Venues and Clubs.
*   **Club Owner**: Registers as 'club_owner'. Can create events.
*   **Faculty (Approver)**: Registers as 'faculty'. Approves venue bookings.
*   **Student**: Registers as 'student'. Views events and registers.

## 2. Venue Management (Admin/Faculty)
*   Admin creates Venues with capacity and assigns an `approver` (Faculty ID).
*   Faculty logs in to view their "Approvals Dashboard".

## 3. Event Creation Flow (Club Owner)
1.  Club Owner logs in and goes to "My Club".
2.  Clicks "Create Event".
3.  Fills form: Name, Description, Date, Start Time, End Time, Venue (Dropdown), Max Slots.
4.  **Backend Action**: 
    *   Creates `Event` with status `pending`.
    *   Creates `VenueBooking` request with status `pending`.

## 4. Venue Approval Flow (Faculty)
1.  Faculty logs in and sees "Pending Requests" on their dashboard.
2.  Checks details. System warns if another approved booking exists for that time (Conflict Check).
3.  **Action**:
    *   **Approve**: Updates `VenueBooking` status to `approved`. The `Event` status automatically updates to `approved` (Active).
    *   **Reject**: Updates `VenueBooking` status to `rejected` with remarks. The `Event` status updates to `rejected`.

## 5. Student Registration Flow (Student)
1.  Student logs in. They see *only* `approved` (Active) events on the "Events List".
2.  Clicks an event to view details.
3.  Clicks "Register".
4.  **Backend Action**:
    *   Checks if `registeredCount` < `maxSlots`.
    *   Checks if already registered.
    *   Adds record to `EventRegistration`.
    *   Increments `registeredCount` on Event.

## 6. Frontend Pages
*   **Home / Events List**: Public view of approved events.
*   **Login / Register**: Authentication.
*   **Admin Dashboard**: Manage base data.
*   **Club Dashboard**: Create events, view status of requests.
*   **Approver Dashboard**: View booking requests, approve/reject buttons.
*   **Student Dashboard**: View registered events.
