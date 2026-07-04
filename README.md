# 🚌 School Transport Bus Tracker

A real-time school bus tracking system with three integrated web apps for parents, drivers, and administrators.

## 📱 Apps

### 1. Parent App (`parent.html`)
- Real-time bus location tracking
- Child selection (multiple children)
- ETA predictions
- Status updates and notifications
- Trip statistics

### 2. Driver App (`driver.html`)
- GPS location broadcasting
- Trip start/end controls
- Route stop management
- Status updates (on-time/delayed/arriving)
- Quick action buttons

### 3. Admin Dashboard (`admin.html`)
- Overall system monitoring
- Bus management (add/edit/view)
- Performance analytics
- Real-time alerts
- Data export

## 🚀 Features

- **Real-time Tracking**: Updates every 5 seconds
- **Live Location**: GPS-based positioning
- **Notifications**: Instant alerts for delays/arrivals
- **Multi-User**: Three distinct user types
- **Firebase Backend**: Real-time database synchronization
- **Responsive**: Works on mobile and desktop
- **Interactive Maps**: OpenStreetMap integration

## 🛠️ Technology Stack

- HTML5, CSS3, JavaScript (ES Modules)
- Firebase Realtime Database
- Firebase Authentication
- OpenStreetMap (Leaflet/iframe)
- Geolocation API

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/school-bus-tracker.git
cd school-bus-tracker
Open the files in a browser:

Use a local server (Live Server by Ritwik Dey.)

Or deploy to a web hosting service

Firebase Setup:

The config.js file already contains your Firebase configuration

Ensure Firebase Realtime Database is enabled

Set appropriate security rules