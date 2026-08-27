# Bangalore Pincode Explorer

A full-stack web app to look up the area name(s) for any Indian pincode, with a special flag for Bangalore (560xxx) pincodes.

Built for the Internshala full-stack assignment.

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js, Express
- **Data source:** [India Post public API](https://api.postalpincode.in/)

## Features

- Enter any 6-digit Indian pincode and get the associated post office / area name(s)
- Clearly flags whether the pincode belongs to Bangalore
- Displays district, state, division, and branch type for each matching area
- Basic input validation and error handling (invalid pincode, not found, upstream API failure)

## Project Structure

```
bangalore-pincode-explorer/
├── backend/
│   ├── server.js        # Express API server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Main React component
│   │   ├── main.jsx      # React entry point
│   │   └── index.css     # Styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Setup & Run Locally

### 1. Backend

```bash
cd backend
npm install
npm start
```

The API server runs on `http://localhost:5000`.

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` and proxies `/api` requests to the backend.

## API

**GET** `/api/pincode/:code`

Returns area details for a 6-digit pincode.

Example response:

```json
{
  "pincode": "560001",
  "isBangalore": true,
  "areaCount": 1,
  "areas": [
    {
      "name": "Bangalore GPO",
      "branchType": "Head Post Office",
      "district": "Bangalore",
      "state": "Karnataka",
      "division": "Bangalore City"
    }
  ]
}
```

## Notes

- The India Post API is public and requires no API key.
- CORS is enabled on the backend so the frontend (on a different port) can call it directly during development.
- For production deployment, set `VITE_API_BASE_URL` in the frontend's environment to point to the deployed backend URL.
