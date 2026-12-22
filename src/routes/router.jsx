import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import App from '@/App';
import DoctorsPage from '@/pages/DoctorsPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Code splitting: these pages are downloaded when they are opened for the first time
const DoctorDetailsPage = lazy(() => import('@/pages/DoctorDetailsPage'));
const BookAppointmentPage = lazy(() => import('@/pages/BookAppointmentPage'));
const AppointmentsPage = lazy(() => import('@/pages/AppointmentsPage'));
const EditAppointmentPage = lazy(() => import('@/pages/EditAppointmentPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));

export const router = createBrowserRouter(
  [
    {
      // Layout route: App renders the navbar and an <Outlet /> for the page
      path: '/',
      Component: App,
      children: [
        { index: true, Component: DoctorsPage },
        { path: 'doctors/:id', Component: DoctorDetailsPage },
        { path: 'book', Component: BookAppointmentPage }, // optional: /book?doctorId=3
        { path: 'appointments', Component: AppointmentsPage },
        { path: 'appointments/:id/edit', Component: EditAppointmentPage },
        { path: 'profile', Component: ProfilePage },
        { path: '*', Component: NotFoundPage },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
