# StayEase – Hotel Booking Application

A frontend hotel booking application developed using React.js and modern frontend technologies. Users can search hotels, view hotel details, create bookings, and manage their reservations.

## Features

- Search hotels by destination
- View available hotels
- Filter hotels by rating
- Sort hotel listings
- View detailed hotel information
- Book hotels using a booking form
- Form validation
- Booking confirmation with unique Booking ID
- View My Bookings
- Cancel existing bookings
- Login and Signup functionality
- Protected routes for My Bookings
- Authentication state management using Context API
- Store booking and user data using localStorage

## Technologies Used

- React.js
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- React Router DOM
- Context API
- React Hooks (useState, useEffect, useContext)
- Lucide React
- Browser localStorage

## Project Structure

```text
stayease/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── HotelCard.jsx
│   │   ├── HotelSection.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── hotels.js
│   ├── pages/
│   │   ├── HotelDetails.jsx
│   │   ├── Booking.jsx
│   │   ├── Confirmation.jsx
│   │   ├── MyBookings.jsx
│   │   └── Login.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd stayease
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Create production build

```bash
npm run build
```

## Application Storage

This application uses browser localStorage to store:

- User information
- Login status
- Booking details

## Project Scope and Limitations

This is a frontend demonstration project.

- No backend API integration.
- No database integration.
- No real payment gateway.
- Authentication is simulated using localStorage.
- Booking information is stored locally in the browser.

For production use, secure backend authentication, database integration, and payment gateway integration would be required.

## Learning Outcomes

This project demonstrates practical knowledge of:

- React component architecture
- JSX and reusable components
- Props and state management
- React Hooks
- React Router DOM
- Context API
- Form handling and validation
- Conditional rendering
- Filtering and sorting
- CRUD operations using localStorage
- Production build using Vite

## Author

Developed as a React.js learning and interview demonstration project.