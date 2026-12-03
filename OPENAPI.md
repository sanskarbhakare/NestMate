# NestMate Campus OS - OpenAPI Specification (v1.0)

This document defines the OpenAPI-style REST endpoint specifications required by the NestMate frontend for backend integration.

## Base URL
`https://api.nestmate.edu/v1`

---

## 1. Authentication

### POST `/auth/login`
Authenticate user with email and role.
* **Request Body**:
  ```json
  {
    "email": "student@indira.edu",
    "role": "Student",
    "name": "Aarav Sharma"
  }
  ```
* **Response (200 OK)**:
  ```json
  {
    "name": "Aarav Sharma",
    "email": "student@indira.edu",
    "role": "Student"
  }
  ```

### POST `/auth/logout`
Terminate session.
* **Response (200 OK)**:
  ```json
  {
    "success": true
  }
  ```

---

## 2. Hostel Module

### GET `/hostel/info`
Retrieve hostel block details, room number, and assigned warden.
* **Response (200 OK)**:
  ```json
  {
    "blockName": "Block A - Shivalik Residency",
    "roomNumber": "Room 304",
    "roommates": [
      { "name": "Rohan Patil", "branch": "Computer Engg" }
    ],
    "warden": "Dr. V. K. Deshmukh",
    "image": "https://images.unsplash.com/..."
  }
  ```

### GET `/hostel/outpasses`
Retrieve all student outpasses.
* **Response (200 OK)**:
  ```json
  [
    {
      "id": "PASS-9021",
      "studentName": "Aarav Sharma",
      "roomNumber": "Room 304",
      "destination": "Pune Station",
      "outTime": "2026-12-05T17:00",
      "inTime": "2026-12-07T20:00",
      "reason": "Weekend rest",
      "status": "approved",
      "qrCodeData": "PASS-9021-SECURE"
    }
  ]
  ```

### POST `/hostel/outpasses`
Create a new outpass request.
* **Request Body**:
  ```json
  {
    "destination": "Pune Station",
    "outTime": "2026-12-05T17:00",
    "inTime": "2026-12-07T20:00",
    "reason": "Weekend rest"
  }
  ```
* **Response (201 Created)**: Outpass object.

### PATCH `/hostel/outpasses/:id`
Approve or reject an outpass (Warden).
* **Request Body**:
  ```json
  {
    "status": "approved"
  }
  ```
* **Response (200 OK)**: Updated outpasses array.

### GET `/hostel/tickets`
Retrieve maintenance tickets.
* **Response (200 OK)**: Array of tickets.

### POST `/hostel/tickets`
Raise maintenance complaint.
* **Request Body**:
  ```json
  {
    "category": "electrical",
    "description": "Ceiling fan regulator sparking",
    "proofPhoto": null
  }
  ```
* **Response (201 Created)**: Ticket object.

### PATCH `/hostel/tickets/:id`
Update ticket status or resolution.
* **Request Body**:
  ```json
  {
    "status": "resolved",
    "proofPhoto": "data:image/jpeg;base64,..."
  }
  ```
* **Response (200 OK)**: Updated tickets array.

---

## 3. Gym Module

### GET `/gym/info`
Retrieve fitness center info and current occupancy.
* **Response (200 OK)**:
  ```json
  {
    "name": "Indira Elite Fitness Center",
    "trainer": "Coach Amit Kadam",
    "maxCapacity": 40,
    "currentOccupancy": 23
  }
  ```

### PATCH `/gym/capacity`
Update max capacity (Staff).
* **Request Body**: `{"maxCapacity": 45}`
* **Response (200 OK)**: Updated GymInfo.

### GET `/gym/slots`
Retrieve workout slots and student booking status.
* **Response (200 OK)**: Array of slots.

### POST `/gym/slots/:id/book`
Reserve a workout slot.
* **Response (200 OK)**: `{"success": true, "message": "Booked"}`

### POST `/gym/slots/:id/cancel`
Cancel workout slot reservation.
* **Response (200 OK)**: `{"success": true, "message": "Cancelled"}`

---

## 4. Mess Module

### GET `/mess/info`
Retrieve central dining hall details.
* **Response (200 OK)**: MessInfo object.

### GET `/mess/meals/today`
Retrieve today's meals and skip status.
* **Response (200 OK)**: Array of MealItem.

### POST `/mess/meals/:id/skip`
Toggle meal skip status.
* **Response (200 OK)**: Updated MealItem array.

### POST `/mess/feedback`
Submit meal rating and review tags.
* **Request Body**:
  ```json
  {
    "mealId": "MEAL-LUNCH",
    "rating": 5,
    "tags": ["Tasty", "Fresh"],
    "comment": "Delicious paneer masala!"
  }
  ```
* **Response (200 OK)**: `{"success": true}`

### GET `/mess/menu/weekly`
Retrieve weekly menu schedule.
* **Response (200 OK)**: WeeklyMenuItem array.

### PUT `/mess/menu/weekly`
Update weekly schedule (Manager).
* **Request Body**: WeeklyMenuItem array.
* **Response (200 OK)**: `{"success": true}`

---

## 5. Campus Module

### GET `/campus/info`
Retrieve campus overview.
* **Response (200 OK)**: CampusInfo object.

### GET `/campus/announcements`
Retrieve announcements feed.
* **Response (200 OK)**: Array of Announcement.

### GET `/campus/events`
Retrieve upcoming campus events.
* **Response (200 OK)**: Array of CampusEvent.

### GET `/campus/facilities`
Retrieve facility open/closed status.
* **Response (200 OK)**: Array of Facility.

### GET `/campus/audit-logs`
Retrieve system audit logs (Admin).
* **Response (200 OK)**: Array of AuditLog.
