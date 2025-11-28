# MongoDB Setup Guide

## Quick Start

1. **Install MongoDB** (if not already installed)
   - Windows: Download from https://www.mongodb.com/try/download/community
   - macOS: `brew install mongodb-community`
   - Linux: Follow instructions at https://docs.mongodb.com/manual/installation/

2. **Create `.env` file** in the `backend` directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/realEstateDB
   PORT=5000
   NODE_ENV=development
   ```

3. **Start MongoDB**:
   - Windows: Run `mongod` from command prompt (or start MongoDB service)
   - macOS/Linux: `sudo systemctl start mongod` or `brew services start mongodb-community`

4. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

5. **Seed the database**:
   ```bash
   npm run seed
   ```

6. **Start the server**:
   ```bash
   npm run dev
   ```

## Using MongoDB Atlas (Cloud)

1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/realEstateDB
   ```

## Verify Connection

Check if MongoDB is connected by visiting:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "database": "Connected",
  "timestamp": "2024-..."
}
```

