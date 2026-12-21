# Dream Space 3D — MERN Furniture & Decor Planner

**Dream Space 3D** is a full-stack **MERN** (MongoDB, Express.js, React, Node.js) + **Three.js** web application for designing rooms with interactive 3D furniture and decor, customizing colors and materials, saving layouts to MongoDB, browsing inspiration spaces, and booking interior consultations.

## Key 3D Features

- **Interactive 3D Room Studio** (`/studio`): Built with `three`, `@react-three/fiber`, and `@react-three/drei`.
  - Orbit, zoom, and pan around a lit 3D room with soft shadows.
  - **14 Procedural 3D Furniture & Decor Items** (zero broken external GLB links — works out of the box): Sofa, Armchair, Coffee Table, Dining Table, Chair, Bed, Side Table, Bookshelf, Wardrobe, TV Unit, Floor Lamp, Indoor Plant, Area Rug, and Wall Art.
  - **Live Transform Controls**: Position (X / Z), Rotate (Y), Scale, and custom color swatches for every selected item.
  - **Room Customization**: Adjust room width, depth, wall color, and floor color in real time, plus toggle the floor grid and back/side walls.
  - **Save & Load to MongoDB**: Persist complete 3D room layouts under your account and reopen or edit them anytime.
  - **Live Budget Estimator**: Tracks total estimated furniture cost as you add or remove pieces.
- **Full MERN Backend**: JWT authentication (`bcryptjs` + `jsonwebtoken`), CRUD APIs for 3D room designs, curated spaces, saved moodboards, and consultation bookings.
- **Seed Data Included**: `npm run seed` populates 3 ready-made 3D room layouts (`Living Room`, `Bedroom`, `Home Office`), 6 curated inspiration spaces, and a demo user account.

## Quick Start

### 1. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` with your MongoDB URI and a strong `JWT_SECRET`.

Seed the database:

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

API runs at `http://localhost:5000`.

### 2. Frontend Setup

In a second terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

App runs at `http://localhost:5173`. Open **3D Studio** in the top bar (or navigate to `/studio`).

## Demo Account (after `npm run seed`)

- **Email**: `demo@dreamspace.app`
- **Password**: `dream1234`

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Create user account |
| POST | `/api/auth/login` | Public | Log in & get JWT |
| GET | `/api/auth/me` | Private | Current user profile |
| GET | `/api/designs` | Public | List public 3D room designs |
| GET | `/api/designs/mine` | Private | List current user's 3D room designs |
| GET | `/api/designs/:id` | Public | Get single 3D room design |
| POST | `/api/designs` | Private | Save a new 3D room design |
| PUT | `/api/designs/:id` | Private | Update own 3D room design |
| DELETE | `/api/designs/:id` | Private | Delete own 3D room design |
| GET | `/api/spaces` | Public | List curated inspiration spaces |
| GET | `/api/spaces/:id` | Public | Get space details |
| POST | `/api/spaces/:id/save` | Private | Toggle favorite space |
| GET | `/api/spaces/user/saved` | Private | Get saved inspiration spaces |
| POST | `/api/consultations` | Public/Private | Submit consultation request |


## Recent UI additions
- Expanded landing page with hero, feature highlights, interior inspiration cards, saved-room section and call-to-action.
- Added About, Services and Contact pages.
- Added a light/dark theme switch in the top navigation. The selected theme is remembered in browser local storage.
- The existing `Studio3D.jsx`, `RoomCanvas.jsx`, furniture catalog and 3D components were not edited; the 3D studio content keeps its original styling.

## Run locally
1. Open a terminal in `client` and run `npm install`, then `npm run dev`.
2. Open another terminal in `server` and run `npm install`, then `npm run dev` (or the start command documented in the server package).
3. Copy `.env.example` to `.env` in both folders and configure the MongoDB connection and JWT settings before using database-backed features.
