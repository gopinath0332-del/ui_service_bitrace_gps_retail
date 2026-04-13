# Bitrace GPS Retail — UI Service

A React-based Vehicle Management System (VMS) frontend that provides real-time GPS tracking, geo-fencing, and reporting for a fleet of vehicles. Packaged as a Java WAR file for deployment on a servlet container.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Build & Deployment](#build--deployment)
- [State Management](#state-management)
- [Vehicle Status Model](#vehicle-status-model)

---

## Overview

This application is the frontend for the **Bitrace VMS** platform. It communicates with a REST backend at:

```text
http://vms.bitracetech.com/VMSAPI/v1
```

The React app lives under `src/main/app/` and is compiled by Webpack into static assets. Maven then packages those assets into a WAR file (`target/vms.war`) ready for deployment.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 16 + Redux |
| Routing | React Router v2/v4 (hash history) |
| Styling | LESS, Bootstrap 3, Material-UI, Font Awesome 4 |
| HTTP Client | Axios |
| Build Tool | Webpack 3, Babel (ES2015/Stage-0) |
| Packaging | Maven 3 (WAR) |
| Dev Server | webpack-dev-server (port **9090**) |
| Map | Google Maps JavaScript API |

---

## Project Structure

```text
├── pom.xml                         # Maven build — produces vms.war
├── build.sh                        # Full build: npm install → webpack → mvn package
├── server.sh                       # Start webpack-dev-server for local development
├── src/
│   ├── main/
│   │   ├── app/                    # React application root
│   │   │   ├── config/             # Webpack configs (common / dev / prod)
│   │   │   ├── src/
│   │   │   │   ├── actions/        # Redux action types and creators
│   │   │   │   ├── app/            # App entry, Redux store setup
│   │   │   │   ├── components/     # UI components (one folder per feature)
│   │   │   │   │   ├── boundary/   # Geo-fence configuration screen
│   │   │   │   │   ├── dashboard/  # Live multi-vehicle map overview
│   │   │   │   │   ├── datePicker/ # Custom date-time picker
│   │   │   │   │   ├── login/      # Authentication screens
│   │   │   │   │   ├── maps/       # Google Maps wrappers and markers
│   │   │   │   │   ├── notification/ # Notification settings
│   │   │   │   │   ├── profile/    # User profile
│   │   │   │   │   ├── reports/    # Reports (history, fence, speed, SOS)
│   │   │   │   │   ├── table/      # Reusable data table
│   │   │   │   │   ├── trace/      # Historical route playback
│   │   │   │   │   ├── track/      # Live single-vehicle tracking
│   │   │   │   │   ├── vehicles/   # Vehicle management
│   │   │   │   │   └── view/       # Layout: Header, Sidebar, Main shell
│   │   │   │   ├── reducer/        # Redux reducers (app, dashboard, reports, notification)
│   │   │   │   ├── services/       # Axios API service modules
│   │   │   │   └── util/           # Shared utilities and constants
│   │   └── webapp/                 # Static assets + web.xml (WAR root)
```

---

## Features

### Dashboard (`/home`)
- Displays all vehicles as map markers on Google Maps.
- Polls the backend every **10 seconds** for updated positions.
- Markers are colour-coded and icon-swapped by vehicle status (OFF / IDLE / RUNNING) and vehicle type (car / motorbike / truck).
- A Summary panel lets you filter markers by status and jump to Track or Trace for any vehicle.

### Live Track (`/track`)
- Select a single vehicle to follow in real time.
- Polls every **8 seconds** for the latest coordinates.
- Smoothly animates the marker along the route using a polyline and Haversine-based distance calculation.
- Info window shows name, coordinates, address, and last-seen time.

### Trace (`/trace`)
- Replays a vehicle's historical route on the map.

### Boundary (`/boundary`)
- Per-vehicle geo-fence configuration:
  - Draw a circle fence by clicking the map or using the place-search box.
  - Set fence radius (km) and enable/disable fence breach alerts.
  - Set speed limit and enable/disable over-speed alerts.
- Settings are persisted to the backend via PUT request.

### Reports (`/reports`)
- Filter by vehicle and date range; four sub-reports load in parallel:
  - **Vehicle History** — all recorded positions in the period.
  - **Geo-fence Events** — fence entry/exit records.
  - **Over-speed Events** — speed threshold violations.
  - **SOS Alerts** — emergency button activations.
- Each sub-report supports in-browser **export to PDF**.

### Vehicles (`/vehicles`)
- View and manage the registered vehicle fleet.

### Profile & Notifications
- Update user profile details (name, mobile, etc.).
- Configure communication/notification preferences.

### Authentication
- Token-based login. Credentials and auth token are stored in `sessionStorage`.
- Username (3–40 chars), password (5–30 chars) validation on the client side.
- Default map centre defaults to the user's registered lat/lng (falls back to Chennai: `13.0827, 80.2707`).

---

## API Reference

All endpoints are relative to `http://vms.bitracetech.com/VMSAPI/v1`.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/track/vehicles` | All vehicle positions |
| GET | `/trace/vehiclesdata` | Device metadata |
| GET | `/track/latlong/{vehicleId}` | Single vehicle position |
| GET | `/track/livelatlong/{vehicleId}/time/{timestamp}` | Live position since timestamp |
| GET | `/vehicletracedata/number/{id}/start/{s}/end/{e}` | Historical trace data |
| GET | `/vehicletracedatareport/...` | Export trace as PDF |
| GET | `/vehiclegeofence/number/{id}/start/{s}/end/{e}` | Geo-fence events |
| GET | `/vehiclegeofencereport/...` | Export fence report |
| GET | `/vehiclespeed/number/{id}/start/{s}/end/{e}` | Over-speed events |
| GET | `/vehiclespeedreport/...` | Export speed report |
| GET | `/vehiclesosdata/number/{id}/start/{s}/end/{e}` | SOS alerts |
| GET | `/vehiclesosdatareport/...` | Export SOS report |
| GET | `/stopvehicle/number/{vehicleNumber}` | Remote stop vehicle |
| GET | `/startvehicle/number/{vehicleNumber}` | Remote start vehicle |
| GET | `/vehicleruntime/number/{n}/start/{s}/end/{e}` | Vehicle run duration |
| GET | `/vehicletotalrun/number/{n}/start/{s}/end/{e}` | Total distance travelled |
| GET | `/vehicles` | List all vehicles |
| GET | `/settings/communication` | Get notification settings |
| POST | `/settings/communication` | Update notification settings |
| PUT | `/users` | Update user profile |
| GET | `/logout` | Invalidate session |

---

## Getting Started

### Prerequisites

- Node.js ≥ 8 and npm
- Java JDK 8+ and Maven 3 (for WAR packaging only)
- A Google Maps API key embedded in the HTML template

### Run the development server

```bash
# Install dependencies and start webpack-dev-server on port 9090
sh server.sh

# Or manually:
npm install --prefix src/main/app
npm run dev --prefix src/main/app
```

Open `http://localhost:9090` in your browser. Hot-module replacement is enabled.

Available npm scripts (run from `src/main/app/`):

| Script | Description |
| --- | --- |
| `npm run dev` | Dev server with HMR on port 9090 |
| `npm run build` | Production Webpack bundle |
| `npm run watch` | Watch mode (no server) |

---

## Build & Deployment

Run the full build script to produce a deployable WAR:

```bash
sh build.sh
```

This executes three steps:
1. `npm install` — installs frontend dependencies
2. `npm run build` — compiles and bundles the React app into `src/main/webapp/`
3. `mvn clean install` — packages everything into `target/vms.war`

Deploy `target/vms.war` to any Java servlet container (Tomcat, JBoss, etc.).

---

## State Management

Redux store shape:

| Slice | Managed by | Key state |
| --- | --- | --- |
| `app` | `reducer/app.js` | Device details, vehicle list |
| `dashboard` | `reducer/dashboard.js` | Marker filter, active marker info |
| `reports` | `reducer/reports.js` | Selected vehicle, date filter, vehicle list |
| `notification` | `reducer/notification.js` | Notification settings |

Middleware: `redux-thunk`, `redux-promise-middleware`, `redux-logger`.

---

## Vehicle Status Model

Each GPS device reports an ACC status code which is mapped as follows:

| Raw status | Speed | Derived status | Map icon |
| --- | --- | --- | --- |
| `"00"` | any | **OFF** | `*Stop.png` |
| `"01"` | 0 | **IDLE** | `*Idle.png` |
| `"01"` | > 0 | **RUNNING** | `*Start.png` |

Icons are prefixed by vehicle type: `car`, `bike`, or `truck` (default).

---

*Powered by Bitrace Technologies*
