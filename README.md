# Mawid

A medical appointment booking app built with React. Patients can find a doctor by name, specialty or day, then book, reschedule or cancel a clinic visit.

**Live demo:** https://zeyadwaled25.github.io/medical-app-reactProject/

![Doctors page](screenshots/home.png)

## Features

- Browse doctors, search by name, and filter by specialty, visit day or favorites
- Doctor profile with working days and visit times
- Booking form with clear validation messages: required fields, email and mobile format, no past dates, only the doctor's working days
- Manage appointments: view upcoming and past visits, reschedule, or cancel after a confirmation
- Saved profile that fills in the booking form
- Dark and light theme, saved in the browser
- Loading skeletons, error messages with retry, empty states and a 404 page
- Responsive layout for desktop and mobile

## Tech stack

| Purpose     | Library                           |
| ----------- | --------------------------------- |
| UI          | React 19, Tailwind CSS, shadcn/ui |
| Routing     | React Router (Data Mode)          |
| Forms       | React Hook Form                   |
| State       | Zustand                           |
| HTTP client | Axios                             |
| Mock API    | json-server                       |
| Build tool  | Vite                              |

## Getting started

### Prerequisites

Node.js 22.22 or newer.

### Installation

```bash
git clone https://github.com/zeyadwaled25/medical-app-reactProject.git
cd medical-app-reactProject
npm install
```

### Run

The app needs the API and the website running at the same time, in two terminals:

```bash
npm run server   # API on http://localhost:3001
npm run dev      # Website on http://localhost:5173
```

### Environment variables

The defaults work for local development. To use another API, copy `.env.example` to `.env` and edit it.

| Variable            | Description          | Default                 |
| ------------------- | -------------------- | ----------------------- |
| `VITE_API_BASE_URL` | Base URL of the API  | `http://localhost:3001` |

### Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the website in development mode   |
| `npm run server`  | Start json-server with `db.json`        |
| `npm run build`   | Create the production build in `dist`   |
| `npm run preview` | Preview the production build            |
| `npm run lint`    | Check the code with oxlint              |
| `npm run deploy`  | Publish the website to GitHub Pages     |

## API

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/doctors`          | List doctors             |
| GET    | `/doctors/:id`      | Get one doctor           |
| GET    | `/appointments`     | List appointments        |
| GET    | `/appointments/:id` | Get one appointment      |
| POST   | `/appointments`     | Book an appointment      |
| PUT    | `/appointments/:id` | Update an appointment    |
| DELETE | `/appointments/:id` | Delete an appointment    |

## Project structure

```
src/
├── components/   Reusable components (ui/ holds the shadcn/ui components)
├── hooks/        useFetch, useDebounce
├── lib/          Date helpers and validation rules
├── pages/        One component per route
├── routes/       Router configuration
├── services/     Axios instance and API functions
└── stores/       Zustand store
```

## Deployment

The website runs on GitHub Pages:

```bash
npm run deploy
```

This builds the project and publishes `dist` to the `gh-pages` branch. json-server runs only on a local machine, so the published site uses [MockAPI](https://mockapi.io) with the same endpoints. Its address is `VITE_API_BASE_URL` in `.env.production`.

## Screenshots

| Booking form | Validation |
| --- | --- |
| ![Booking form](screenshots/book.png) | ![Validation messages](screenshots/validation.png) |

| Appointments | Dark theme |
| --- | --- |
| ![Appointments](screenshots/appointments.png) | ![Dark theme](screenshots/dark.png) |

![Mobile layout](screenshots/mobile.png)

## Author

Zeyad Waled, [@zeyadwaled25](https://github.com/zeyadwaled25)
