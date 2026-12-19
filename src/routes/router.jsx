import { createBrowserRouter } from 'react-router';
import App from '@/App';
import NotFoundPage from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    // Layout route: App renders the navbar and an <Outlet /> for the page
    path: '/',
    Component: App,
    children: [
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
