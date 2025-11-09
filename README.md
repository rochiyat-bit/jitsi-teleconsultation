# Teleconsultation Platform

A comprehensive, production-ready teleconsultation web application built with Next.js 14+, Jitsi Meet, and PostgreSQL. This platform enables secure video consultations between patients and doctors, with complete appointment scheduling, billing management, and multi-role access control.

## Features

### Core Functionality
- **User Authentication**: Secure authentication with NextAuth.js supporting credentials and OAuth (Google)
- **Multi-Role System**: Patient, Doctor, and Admin roles with appropriate permissions
- **Appointment Scheduling**: Book, reschedule, and manage appointments with real-time availability
- **Video Consultations**: Secure video consultations powered by Jitsi Meet
- **Consultation Logging**: Comprehensive logging of all consultation events
- **Billing System**: Automated billing with Stripe integration
- **Notifications**: In-app, email, and SMS notifications
- **Doctor Profiles**: Detailed profiles with specializations, ratings, and availability
- **Patient Records**: Secure medical history and consultation records

### Technical Features
- **TypeScript**: Full type safety across the application
- **Sequelize ORM**: Type-safe database operations with PostgreSQL
- **Validation**: Zod schemas for all user inputs
- **Security**: Password hashing, JWT tokens, role-based access control
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **API Documentation**: RESTful API with comprehensive documentation

## Technology Stack

- **Framework**: Next.js 14.2+ (App Router, TypeScript)
- **Database**: PostgreSQL 15+
- **ORM**: Sequelize 6.35+ with TypeScript
- **Authentication**: NextAuth.js 4.24+
- **Video**: Jitsi Meet External API
- **UI**: Tailwind CSS 3.4+ + shadcn/ui
- **Validation**: Zod 3.22+
- **Payment**: Stripe API
- **Email**: Nodemailer

## Prerequisites

- Node.js 18.17.0 or higher
- PostgreSQL 15 or higher
- npm 9.0.0 or higher

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd jitsi-teleconsultation
```

### 2. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Set Up Database

#### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL with Docker Compose
docker-compose up -d postgres

# The database will be available at:
# Host: localhost
# Port: 5432
# Database: teleconsult
# User: postgres
# Password: postgres
```

#### Option B: Local PostgreSQL

Install PostgreSQL and create a database:

```bash
createdb teleconsult
```

### 4. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/teleconsult

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-min-32-characters-long

# Jitsi
NEXT_PUBLIC_JITSI_DOMAIN=meet.jit.si

# Email (Optional - for notifications)
EMAIL_SERVER=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@teleconsult.com

# Stripe (Optional - for payments)
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 5. Initialize Database

The database tables will be created automatically on first run. To seed with sample data:

```bash
npm run db:seed
```

This creates:
- 1 Admin account
- 3 Doctor accounts
- 2 Patient accounts

**Sample Credentials:**

Admin:
- Email: `admin@teleconsult.com`
- Password: `Admin@123`

Doctor:
- Email: `dr.smith@teleconsult.com`
- Password: `Doctor@123`

Patient:
- Email: `patient1@example.com`
- Password: `Patient@123`

### 6. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
teleconsultation-app/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Authentication pages
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── (dashboard)/              # Protected dashboard routes
│   │   │   ├── dashboard/
│   │   │   ├── appointments/
│   │   │   ├── consultations/
│   │   │   ├── patients/
│   │   │   ├── doctors/
│   │   │   ├── billing/
│   │   │   └── settings/
│   │   ├── consultation/             # Video consultation room
│   │   │   └── [roomId]/
│   │   ├── api/                      # API routes
│   │   │   ├── auth/
│   │   │   ├── appointments/
│   │   │   ├── consultations/
│   │   │   ├── billing/
│   │   │   ├── users/
│   │   │   ├── notifications/
│   │   │   └── reports/
│   │   └── layout.tsx
│   ├── components/                   # React components
│   │   ├── ui/                       # shadcn/ui components
│   │   ├── auth/
│   │   ├── appointments/
│   │   ├── consultation/
│   │   ├── billing/
│   │   ├── dashboard/
│   │   └── shared/
│   ├── lib/                          # Utilities and libraries
│   │   ├── db/                       # Database configuration
│   │   │   ├── models/               # Sequelize models
│   │   │   ├── config.ts
│   │   │   └── seed.ts
│   │   ├── auth/                     # Authentication utilities
│   │   ├── utils/                    # Helper functions
│   │   ├── validations/              # Zod schemas
│   │   └── constants/                # Constants
│   ├── types/                        # TypeScript type definitions
│   └── middleware.ts                 # Next.js middleware
├── public/                           # Static assets
├── .env.example                      # Environment variables template
├── docker-compose.yml                # Docker Compose configuration
├── next.config.js                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
└── package.json
```

## Database Models

The application includes the following database models:

- **User**: Core user authentication and profile
- **DoctorProfile**: Doctor-specific information
- **PatientProfile**: Patient-specific information
- **Appointment**: Appointment scheduling
- **Consultation**: Video consultation records
- **ConsultationLog**: Detailed consultation event logging
- **Billing**: Billing and invoices
- **PaymentTransaction**: Payment processing records
- **Notification**: User notifications
- **AuditLog**: System audit trail

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (handled by NextAuth)
- `POST /api/auth/logout` - Logout

### Appointments
- `GET /api/appointments` - List appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/:id` - Get appointment details
- `PATCH /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

### Consultations
- `POST /api/consultations` - Create consultation room
- `GET /api/consultations/:id` - Get consultation details
- `PATCH /api/consultations/:id` - Update consultation notes
- `POST /api/consultations/:id/start` - Start consultation
- `POST /api/consultations/:id/end` - End consultation

### Billing
- `GET /api/billing` - List billing records
- `POST /api/billing` - Create billing record
- `POST /api/billing/:id/pay` - Process payment

## Development

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Database Operations

```bash
# Seed database with sample data
npm run db:seed

# Run migrations (if using migrations)
npm run db:migrate
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Environment Variables for Production

Ensure all environment variables are set in your production environment:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_URL`: Production URL
- `NEXTAUTH_SECRET`: Strong random secret (32+ characters)
- Email and payment gateway credentials

### Database Setup

For production, use a managed PostgreSQL service:
- Vercel Postgres
- AWS RDS
- DigitalOcean Managed Database
- Supabase

## Security Considerations

- All passwords are hashed with bcrypt (12 rounds)
- JWT-based session management
- Role-based access control on all routes
- Input validation with Zod on all endpoints
- SQL injection prevention via Sequelize ORM
- XSS protection via React
- CSRF protection via NextAuth
- HTTPS required in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Create an issue in the GitHub repository
- Contact: support@teleconsult.com

## Roadmap

### Phase 1 (Current)
- ✅ User authentication
- ✅ Database models
- ✅ Basic API structure
- ⏳ UI components
- ⏳ Video consultation integration

### Phase 2 (Planned)
- [ ] Complete appointment booking flow
- [ ] Payment processing
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics and reports

### Phase 3 (Future)
- [ ] Mobile app (React Native)
- [ ] AI-powered symptom checker
- [ ] Prescription delivery integration
- [ ] Multi-language support
- [ ] Video recording and playback

## Acknowledgments

- Next.js team for the amazing framework
- Jitsi team for the open-source video platform
- shadcn for the beautiful UI components
- All open-source contributors

---

Built with ❤️ for better healthcare access
