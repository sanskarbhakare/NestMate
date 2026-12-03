# NestMate - Campus OS

NestMate is the unified campus management platform built for modern educational institutions (featuring Indira College of Engineering and Management, Group STEALTH, FE Division A, 2026-27). It unifies Hostel Management, Gym & Fitness Hub, Mess & Dining Operations, and Campus Ticketing into one intelligent ecosystem.

---

## Setup & Running Instructions

1. **Prerequisites**: Node.js (v18+) and npm installed.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   The application runs on port `3000`.
4. **Production Build**:
   ```bash
   npm run build
   ```

---

## API Mapping Table (`/lib/api/*`)

| API Function | HTTP Method | REST Endpoint Path | Request Body / Parameters | Response Structure |
| :--- | :--- | :--- | :--- | :--- |
| **`getCurrentUser()`** | `GET` | `/api/auth/me` | None | `{ name: string, email: string, role: string }` |
| **`login()`** | `POST` | `/api/auth/login` | `{ email: string, role: string, name?: string }` | `{ name: string, email: string, role: string }` |
| **`logout()`** | `POST` | `/api/auth/logout` | None | `{ success: boolean }` |
| **`getHostelInfo()`** | `GET` | `/api/hostel/info` | None | `{ blockName: string, roomNumber: string, roommates: array, warden: string, image: string }` |
| **`getOutpasses()`** | `GET` | `/api/hostel/outpasses` | None | `Array<Outpass>` |
| **`createOutpass()`** | `POST` | `/api/hostel/outpasses` | `{ destination: string, outTime: string, inTime: string, reason: string }` | `Outpass` |
| **`updateOutpassStatus()`** | `PATCH` | `/api/hostel/outpasses/:id` | `{ status: 'approved' | 'rejected', rejectionReason?: string }` | `Array<Outpass>` |
| **`getMaintenanceTickets()`** | `GET` | `/api/hostel/tickets` | None | `Array<MaintenanceTicket>` |
| **`createMaintenanceTicket()`** | `POST` | `/api/hostel/tickets` | `{ category: string, description: string, proofPhoto?: string }` | `MaintenanceTicket` |
| **`updateTicketStatus()`** | `PATCH` | `/api/hostel/tickets/:id` | `{ status: string, proofPhoto?: string }` | `Array<MaintenanceTicket>` |
| **`getGateLogs()`** | `GET` | `/api/security/gate-logs` | None | `Array<GateLog>` |
| **`verifyAndLogPass()`** | `POST` | `/api/security/verify` | `{ passId: string }` | `{ success: boolean, message: string, log?: GateLog }` |
| **`getGymInfo()`** | `GET` | `/api/gym/info` | None | `GymInfo` |
| **`updateGymCapacity()`** | `PATCH` | `/api/gym/capacity` | `{ maxCapacity: number }` | `GymInfo` |
| **`getGymSlots()`** | `GET` | `/api/gym/slots` | None | `Array<GymSlot>` |
| **`bookSlot()`** | `POST` | `/api/gym/slots/:id/book` | None | `{ success: boolean, message: string }` |
| **`cancelSlot()`** | `POST` | `/api/gym/slots/:id/cancel` | None | `{ success: boolean, message: string }` |
| **`getEquipment()`** | `GET` | `/api/gym/equipment` | None | `Array<EquipmentItem>` |
| **`reportGymEquipment()`** | `POST` | `/api/gym/equipment/report` | `{ equipmentName: string }` | `{ success: boolean }` |
| **`getMessInfo()`** | `GET` | `/api/mess/info` | None | `MessInfo` |
| **`getTodayMeals()`** | `GET` | `/api/mess/meals/today` | None | `Array<MealItem>` |
| **`toggleSkipMeal()`** | `POST` | `/api/mess/meals/:id/skip` | None | `Array<MealItem>` |
| **`submitMealRating()`** | `POST` | `/api/mess/feedback` | `{ mealId: string, rating: number, tags: array, comment: string }` | `{ success: boolean }` |
| **`getWeeklyMenu()`** | `GET` | `/api/mess/menu/weekly` | None | `Array<WeeklyMenuItem>` |
| **`updateWeeklyMenu()`** | `PUT` | `/api/mess/menu/weekly` | `Array<WeeklyMenuItem>` | `{ success: boolean }` |
| **`getManagerStats()`** | `GET` | `/api/mess/stats` | None | `ManagerStats` |
| **`logWastage()`** | `POST` | `/api/mess/wastage` | `{ day: string, kg: number }` | `{ success: boolean }` |
| **`getCampusInfo()`** | `GET` | `/api/campus/info` | None | `CampusInfo` |
| **`getAnnouncements()`** | `GET` | `/api/campus/announcements` | None | `Array<Announcement>` |
| **`getEvents()`** | `GET` | `/api/campus/events` | None | `Array<CampusEvent>` |
| **`getFacilities()`** | `GET` | `/api/campus/facilities` | None | `Array<Facility>` |
| **`getMapPins()`** | `GET` | `/api/campus/map-pins` | None | `Array<MapPin>` |
| **`getTimetable()`** | `GET` | `/api/campus/timetable` | None | `Array<TimetableItem>` |
| **`getBusTimings()`** | `GET` | `/api/campus/bus-timings` | None | `Array<BusRoute>` |
| **`getEmergencyContacts()`** | `GET` | `/api/campus/emergency-contacts` | None | `Array<EmergencyContact>` |
| **`getAdminAuditLogs()`** | `GET` | `/api/campus/audit-logs` | None | `Array<AuditLog>` |

---

## Project Team
**Group STEALTH**, First Year (FE) Division A, Academic Year 2026-27  
**Indira College of Engineering and Management**
