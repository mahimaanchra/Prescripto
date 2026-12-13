# Prescripto — Doctor Appointment Booking System

A full-stack web application for booking doctor appointments online. Patients can browse doctors by speciality, book time slots, and manage their appointments. Doctors manage their schedules and appointment status through a dedicated portal. Admins manage the entire platform from a separate dashboard.

---

## Features

**Patient (Frontend)**
- Browse and filter doctors by speciality
- View doctor profiles, experience, fees, and availability
- Book appointments with available time slots
- Cancel appointments
- Manage profile with photo upload
- Online payment via Razorpay

**Doctor Portal (Admin Panel)**
- View upcoming appointments
- Mark appointments as completed or cancelled
- View dashboard with earnings and stats
- Update profile and availability

**Admin Panel**
- Add new doctors with photo upload to Cloudinary
- View and manage all doctors
- View and cancel any appointment
- Dashboard with total doctors, appointments, and patients count

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Axios |
| Admin Panel | React 19, Vite, Tailwind CSS, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB (Mongoose) |
| Image Storage | Cloudinary |
| Auth | JWT |
| Payments | Razorpay |
| File Uploads | Multer |

---

## Project Structure

```
prescripto/
├── Frontend/          # Patient-facing React app
├── Admin/ADMIN/       # Admin + Doctor portal React app
└── Backend/           # Express REST API
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account
- Razorpay account (optional, for payments)

---

### 1. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend/` folder:

```env
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=yourpassword
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CURRENCY=INR
```

Start the backend:

```bash
npm run start        # production (node)
npm run server       # development (nodemon)
```

Backend runs on `http://localhost:4000`

---

### 2. Frontend Setup

```bash
cd Frontend
npm install
```

Create a `.env` file in the `Frontend/` folder:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

---

### 3. Admin Panel Setup

```bash
cd Admin/ADMIN
npm install
```

Create a `.env` file in the `Admin/ADMIN/` folder:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Start the admin panel:

```bash
npm run dev
```

Admin panel runs on `http://localhost:5174`

---

## API Endpoints

### Admin `/api/admin`
| Method | Route | Description |
|---|---|---|
| POST | `/login` | Admin login |
| POST | `/add-doctor` | Add a new doctor |
| POST | `/all-doctors` | Get all doctors |
| POST | `/change-availabilty` | Toggle doctor availability |
| GET | `/appointments` | Get all appointments |
| POST | `/cancel-appointment` | Cancel an appointment |
| GET | `/dashboard` | Get dashboard stats |

### Doctor `/api/doctor`
| Method | Route | Description |
|---|---|---|
| POST | `/login` | Doctor login |
| GET | `/appointments` | Get doctor's appointments |
| POST | `/complete-appointment` | Mark appointment complete |
| POST | `/cancel-appointment` | Cancel an appointment |
| GET | `/dashboard` | Get doctor dashboard stats |
| GET | `/profile` | Get doctor profile |
| POST | `/update` | Update doctor profile |

### User `/api/user`
| Method | Route | Description |
|---|---|---|
| POST | `/register` | Register new patient |
| POST | `/login` | Patient login |
| GET | `/get-profile` | Get patient profile |
| POST | `/update-profile` | Update patient profile |
| POST | `/book-appointment` | Book an appointment |
| GET | `/appointments` | Get patient appointments |
| POST | `/cancel-appointment` | Cancel an appointment |
| POST | `/payment-razorpay` | Initiate Razorpay payment |
| POST | `/verifyRazorpay` | Verify Razorpay payment |

---

## Environment Variables Reference

| Variable | Used In | Description |
|---|---|---|
| `MONGODB_URI` | Backend | MongoDB connection string |
| `CLOUDINARY_NAME` | Backend | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Backend | Cloudinary API key |
| `CLOUDINARY_SECRET_KEY` | Backend | Cloudinary API secret |
| `ADMIN_EMAIL` | Backend | Admin login email |
| `ADMIN_PASSWORD` | Backend | Admin login password |
| `JWT_SECRET` | Backend | Secret for signing JWTs |
| `RAZORPAY_KEY_ID` | Backend + Frontend | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Backend | Razorpay key secret |
| `CURRENCY` | Backend | Currency code (e.g. INR) |
| `VITE_BACKEND_URL` | Frontend + Admin | Backend API base URL |

---

## Doctor Specialities

- General Physician
- Gynecologist
- Dermatologist
- Pediatricians
- Neurologist
- Gastroenterologist

---

## Notes

- Doctor images are uploaded to Cloudinary via the Admin panel. Make sure your Cloudinary API key has **Master Admin** role with upload permissions.
- Razorpay keys are optional — payment features will not work without them but the rest of the app functions normally.
- The admin login credentials are set directly in the backend `.env` as `ADMIN_EMAIL` and `ADMIN_PASSWORD` — there is no signup flow for admins.
