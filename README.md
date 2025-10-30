# Advanced Filtering MERN Stack Application

This project demonstrates advanced filtering, sorting, and pagination with optimized MongoDB queries and a responsive React interface.

## Features

- **Backend**: Express API with MongoDB aggregation pipelines for efficient data handling.
- **Frontend**: React app with real-time filters (search, date range, sort, pagination), reset option, and CSV/Excel export.
- **Optimization**: Queries use indexes for performance.
- **Sample Data**: Seed script to populate the database.

## Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd advanced-filtering
   ```

2. Backend setup:
   ```bash
   cd backend
   npm install
   # Create .env file with MONGO_URI if needed
   node seed.js  # Seed the database
   npm start
   ```

3. Frontend setup:
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Open http://localhost:3000 in your browser.

## API Endpoints

- `GET /api/products`: Fetch products with filters.
  - Query params: search, startDate, endDate, sortBy, sortOrder, page, limit

## Usage

- Use the search bar to filter by name or category.
- Select date range for createdAt filter.
- Sort by name, price, or date.
- Paginate through results.
- Export to CSV.

## Evaluation Criteria

- Query optimization and aggregation performance.
- UI responsiveness and functional accuracy.
- Code structure, clarity, and modularity.
- Proper export functionality.
