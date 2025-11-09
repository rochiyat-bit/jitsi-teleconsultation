# API Documentation

## Base URL
- Development: `http://localhost:3000/api`
- Production: `https://your-domain.com/api`

## Authentication

All protected endpoints require authentication via NextAuth.js session cookies.

### Register User
**POST** `/api/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "fullName": "John Doe",
  "phoneNumber": "+1234567890",
  "role": "patient" // or "doctor", "admin"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe",
    "role": "patient"
  }
}
```

**Error Responses:**
- `400`: Validation error or user already exists
- `500`: Internal server error

---

## Appointments

### List Appointments
**GET** `/api/appointments`

Get appointments for the authenticated user.

**Query Parameters:**
- `status` (optional): Filter by status (scheduled, confirmed, in_progress, completed, cancelled)
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "patientId": "uuid",
      "doctorId": "uuid",
      "scheduledAt": "2025-11-10T09:00:00Z",
      "duration": 30,
      "status": "scheduled",
      "reason": "General checkup",
      "patient": {
        "id": "uuid",
        "fullName": "Patient Name",
        "email": "patient@example.com"
      },
      "doctor": {
        "id": "uuid",
        "fullName": "Dr. Smith",
        "email": "doctor@example.com"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 5,
    "totalPages": 1
  }
}
```

### Create Appointment
**POST** `/api/appointments`

Book a new appointment (patient only).

**Request Body:**
```json
{
  "doctorId": "uuid",
  "scheduledAt": "2025-11-10T09:00:00Z",
  "duration": 30,
  "reason": "Consultation for headache",
  "notes": "Experiencing headaches for 3 days"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "patientId": "uuid",
    "doctorId": "uuid",
    "scheduledAt": "2025-11-10T09:00:00Z",
    "duration": 30,
    "status": "scheduled",
    "reason": "Consultation for headache"
  }
}
```

### Get Appointment Details
**GET** `/api/appointments/:id`

Get details of a specific appointment.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "patientId": "uuid",
    "doctorId": "uuid",
    "scheduledAt": "2025-11-10T09:00:00Z",
    "duration": 30,
    "status": "scheduled",
    "reason": "Consultation",
    "patient": { /* user object */ },
    "doctor": { /* user object */ },
    "consultation": { /* consultation object if exists */ }
  }
}
```

### Update Appointment
**PATCH** `/api/appointments/:id`

Update appointment details (doctor or patient).

**Request Body:**
```json
{
  "status": "confirmed",
  "notes": "Updated notes"
}
```

### Cancel Appointment
**DELETE** `/api/appointments/:id`

Cancel an appointment.

**Request Body:**
```json
{
  "cancellationReason": "Schedule conflict"
}
```

### Get Available Slots
**GET** `/api/appointments/available-slots`

Get available time slots for a doctor.

**Query Parameters:**
- `doctorId` (required): Doctor's user ID
- `date` (required): Date in YYYY-MM-DD format

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "start": "09:00",
      "end": "09:30"
    },
    {
      "start": "09:30",
      "end": "10:00"
    }
  ]
}
```

---

## Consultations

### Create Consultation Room
**POST** `/api/consultations`

Create a consultation room for an appointment.

**Request Body:**
```json
{
  "appointmentId": "uuid"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "appointmentId": "uuid",
    "roomName": "consultation-abc123",
    "consultationNotes": ""
  }
}
```

### Get Consultation Details
**GET** `/api/consultations/:id`

Get consultation details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "appointmentId": "uuid",
    "roomName": "consultation-abc123",
    "startedAt": "2025-11-10T09:00:00Z",
    "endedAt": null,
    "diagnosis": null,
    "prescription": null,
    "consultationNotes": ""
  }
}
```

### Update Consultation
**PATCH** `/api/consultations/:id`

Update consultation notes, diagnosis, and prescription (doctor only).

**Request Body:**
```json
{
  "diagnosis": "Common cold",
  "prescription": "Rest and fluids. Paracetamol as needed.",
  "consultationNotes": "Patient presents with mild symptoms...",
  "followUpRequired": true,
  "followUpDate": "2025-11-17T09:00:00Z"
}
```

### Start Consultation
**POST** `/api/consultations/:id/start`

Mark consultation as started.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "startedAt": "2025-11-10T09:05:00Z"
  }
}
```

### End Consultation
**POST** `/api/consultations/:id/end`

Mark consultation as ended.

**Request Body:**
```json
{
  "diagnosis": "Common cold",
  "prescription": "Rest and fluids",
  "consultationNotes": "Patient presents with..."
}
```

### Add Consultation Log
**POST** `/api/consultations/:id/logs`

Log an event during consultation.

**Request Body:**
```json
{
  "eventType": "joined",
  "eventData": {
    "participantId": "uuid",
    "timestamp": "2025-11-10T09:00:00Z"
  }
}
```

---

## Billing

### List Billing Records
**GET** `/api/billing`

Get billing records for the authenticated user.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "consultationId": "uuid",
      "patientId": "uuid",
      "doctorId": "uuid",
      "amount": 50.00,
      "currency": "USD",
      "status": "pending",
      "invoiceNumber": "INV-2025-001",
      "totalAmount": 55.00
    }
  ]
}
```

### Create Billing Record
**POST** `/api/billing`

Create a billing record for a consultation.

**Request Body:**
```json
{
  "consultationId": "uuid",
  "amount": 50.00,
  "taxAmount": 5.00,
  "discountAmount": 0
}
```

### Process Payment
**POST** `/api/billing/:id/pay`

Process payment for a billing record.

**Request Body:**
```json
{
  "paymentMethod": "stripe",
  "paymentToken": "tok_xxxx"
}
```

### Download Invoice
**GET** `/api/billing/:id/invoice`

Download invoice PDF.

**Response:** PDF file

---

## Users & Profiles

### Get Current User Profile
**GET** `/api/users/profile`

Get the authenticated user's profile.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe",
    "role": "patient",
    "patientProfile": { /* patient profile object */ }
  }
}
```

### Update Profile
**PATCH** `/api/users/profile`

Update user profile.

**Request Body:**
```json
{
  "fullName": "John Smith",
  "phoneNumber": "+1234567890"
}
```

### List Doctors
**GET** `/api/doctors`

Get list of all doctors.

**Query Parameters:**
- `specialization` (optional): Filter by specialization
- `verified` (optional): Filter verified doctors only

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "email": "doctor@example.com",
      "fullName": "Dr. Smith",
      "doctorProfile": {
        "specialization": "General Practitioner",
        "consultationFee": 50.00,
        "rating": 4.8,
        "isVerified": true
      }
    }
  ]
}
```

---

## Notifications

### List Notifications
**GET** `/api/notifications`

Get notifications for authenticated user.

**Query Parameters:**
- `isRead` (optional): Filter by read status

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "appointment_reminder",
      "title": "Appointment Reminder",
      "message": "Your appointment is tomorrow at 9:00 AM",
      "isRead": false,
      "createdAt": "2025-11-09T10:00:00Z"
    }
  ]
}
```

### Mark Notification as Read
**PATCH** `/api/notifications/:id/read`

Mark a notification as read.

---

## Dashboard & Analytics

### Get Dashboard Stats
**GET** `/api/dashboard/stats`

Get dashboard statistics based on user role.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalAppointments": 10,
    "upcomingAppointments": 3,
    "completedConsultations": 7,
    "totalRevenue": 500.00
  }
}
```

---

## Error Responses

All endpoints may return the following error responses:

**401 Unauthorized:**
```json
{
  "error": "Unauthorized",
  "message": "You must be logged in to access this resource"
}
```

**403 Forbidden:**
```json
{
  "error": "Forbidden",
  "message": "You don't have permission to access this resource"
}
```

**404 Not Found:**
```json
{
  "error": "Not Found",
  "message": "The requested resource was not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

---

## Rate Limiting

API endpoints are rate-limited to prevent abuse:
- Default: 100 requests per minute per IP
- Authentication endpoints: 5 requests per minute per IP

Exceeding the rate limit will result in a `429 Too Many Requests` response.

---

## Webhook Events

### Stripe Payment Webhook
**POST** `/api/billing/webhook/stripe`

Webhook endpoint for Stripe payment events.

This endpoint should be configured in your Stripe dashboard to receive payment event notifications.

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- All monetary amounts are in decimal format (e.g., 50.00)
- UUIDs are used for all ID fields
- Authentication is handled via HTTP-only session cookies
