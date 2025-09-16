# Local Saathi - Service Provider Platform

## Project Structure
```
apps/
├── api/                    # Backend API (Node.js + Express + Firebase)
│   ├── routes/            # API routes
│   │   ├── auth.js       # Authentication routes
│   │   ├── categories.js # Categories management
│   │   ├── services.js   # Services management
│   │   └── bookings.js   # Bookings management
│   ├── scripts/          # Utility scripts
│   │   └── setupInitialData.js
│   ├── index.js          # Main server file
│   ├── package.json
│   ├── .env             # Environment variables
│   └── serviceAccountKey.json # Firebase service account
└── web/                  # Frontend (Angular)
    ├── src/
    │   ├── app/
    │   │   ├── auth/     # Login/Signup components
    │   │   ├── services/ # API service
    │   │   └── ...
    │   └── environments/
    │       └── firebase.ts
    └── package.json
```

## Firebase Collections Structure

### 1. users
```json
{
  "uid": "string",
  "name": "string",
  "email": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 2. providers
```json
{
  "uid": "string",
  "name": "string",
  "email": "string",
  "address": "string",
  "services": ["array of service IDs"],
  "idProofType": "string",
  "idProofFile": "string",
  "status": "pending|approved|rejected",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 3. admins
```json
{
  "uid": "string",
  "name": "string",
  "email": "string",
  "role": "admin",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 4. categories
```json
{
  "name": "string",
  "description": "string",
  "icon": "string",
  "isActive": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 5. services
```json
{
  "name": "string",
  "description": "string",
  "categoryId": "string",
  "basePrice": "number",
  "duration": "string",
  "isActive": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 6. bookings
```json
{
  "userId": "string",
  "providerId": "string",
  "serviceId": "string",
  "scheduledDate": "string",
  "scheduledTime": "string",
  "address": "string",
  "notes": "string",
  "totalAmount": "number",
  "status": "pending|confirmed|in-progress|completed|cancelled",
  "paymentStatus": "pending|paid|refunded",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## Setup Instructions

### Backend Setup (API)

1. Navigate to api directory:
```bash
cd apps/api
```

2. Install dependencies:
```bash
npm install
```

3. Setup Firebase:
   - Place your `serviceAccountKey.json` in the api directory
   - Update `.env` file with correct Firebase database URL

4. Setup initial data:
```bash
npm run setup-data
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup (Web)

1. Navigate to web directory:
```bash
cd apps/web
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User/Provider signup
- `POST /api/auth/login` - User/Provider/Admin login
- `POST /api/auth/create-admin` - Create admin user

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/category/:categoryId` - Get services by category
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user/:userId` - Get user bookings
- `GET /api/bookings/provider/:providerId` - Get provider bookings
- `PUT /api/bookings/:id/status` - Update booking status

## Features Implemented

✅ User signup with Firebase Authentication
✅ Provider signup with additional details
✅ Admin login functionality
✅ Separate Firebase collections for users, providers, and admins
✅ Categories and services management
✅ Bookings system
✅ Error handling and validation
✅ Loading states and user feedback

## Testing

### Thunder Client Testing
Use these endpoints to test the API:

1. **User Signup:**
```json
POST http://localhost:5000/api/auth/signup
{
  "uid": "firebase-uid",
  "name": "John Doe",
  "email": "john@example.com",
  "type": "user"
}
```

2. **Provider Signup:**
```json
POST http://localhost:5000/api/auth/signup
{
  "uid": "firebase-uid",
  "name": "Jane Provider",
  "email": "jane@example.com",
  "type": "provider",
  "address": "123 Main St",
  "services": ["plumbing", "electrical"],
  "idProofType": "aadhar",
  "idProofFile": "aadhar.jpg"
}
```

## Future Enhancements

- File upload for ID proofs
- Payment integration
- Real-time notifications
- Rating and review system
- Advanced search and filtering
- Mobile app development