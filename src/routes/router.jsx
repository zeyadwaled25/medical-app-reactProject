import { createBrowserRouter } from 'react-router';
import App from '@/App';
import DoctorsPage from '@/pages/DoctorsPage';
import NotFoundPage from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    // Layout route: App renders the navbar and an <Outlet /> for the page
    path: '/',
    Component: App,
    children: [
      { index: true, Component: DoctorsPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
