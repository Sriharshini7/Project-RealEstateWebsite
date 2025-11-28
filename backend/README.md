# Real Estate Backend API

Backend server for the Real Estate Property Management System with MongoDB database.

## Features

- **Property Management**: CRUD operations for properties
- **Contact Inquiries**: Store and manage customer inquiries
- **Saved Properties**: User favorites functionality
- **EMI Calculator**: Calculate and store EMI calculations
- **RESTful API**: Clean API endpoints for all operations

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/realEstateDB
PORT=5000
NODE_ENV=development
```

3. Start MongoDB (if using local MongoDB):
```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
```

4. Seed the database with sample data:
```bash
npm run seed
```

5. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Properties

- `GET /api/properties` - Get all properties (with optional filters: location, type, minPrice, maxPrice, bedrooms, status, featured)
- `GET /api/properties/:id` - Get single property by ID
- `POST /api/properties` - Create new property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property
- `GET /api/properties/location/:location` - Get properties by location

### Contacts

- `GET /api/contacts` - Get all contact inquiries (admin)
- `GET /api/contacts/:id` - Get single contact inquiry
- `POST /api/contacts` - Create new contact inquiry
- `PUT /api/contacts/:id` - Update contact status
- `DELETE /api/contacts/:id` - Delete contact inquiry

### Saved Properties

- `GET /api/saved-properties/:userId` - Get all saved properties for a user
- `POST /api/saved-properties` - Save a property to favorites
- `DELETE /api/saved-properties/:userId/:propertyId` - Unsave a property
- `GET /api/saved-properties/:userId/:propertyId/check` - Check if property is saved

### EMI Calculator

- `POST /api/emi/calculate` - Calculate EMI and save to database

### Health Check

- `GET /api/health` - Check server and database status

## Database Models

### Property
- type, title, location, price, pricePerSqft, area
- bedrooms, bathrooms, images, amenities
- description, coordinates, status, featured

### Contact
- name, email, phone, message, action
- propertyId, propertyTitle, status

### SavedProperty
- userId, propertyId, savedAt

### EMICalculation
- principal, interestRate, loanTerm
- emi, totalInterest, totalPayment, propertyId

## MongoDB Connection

### Local MongoDB
```env
MONGODB_URI=mongodb://localhost:27017/realEstateDB
```

### MongoDB Atlas (Cloud)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/realEstateDB
```

## Environment Variables

Create a `.env` file with the following variables:

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Example API Calls

### Get all properties
```bash
curl http://localhost:5000/api/properties
```

### Get properties with filters
```bash
curl "http://localhost:5000/api/properties?location=Banjara%20Hills&type=Villa&minPrice=20000000"
```

### Create contact inquiry
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "message": "Interested in property",
    "action": "Call"
  }'
```

### Calculate EMI
```bash
curl -X POST http://localhost:5000/api/emi/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "principal": 20000000,
    "interestRate": 8.5,
    "loanTerm": 120
  }'
```

## License

MIT

