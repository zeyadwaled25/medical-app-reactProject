import { Suspense, useEffect } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import Navbar from '@/components/Navbar';
import PageSkeleton from '@/components/PageSkeleton';
import { Toaster } from '@/components/ui/toast';
import { useAppStore } from '@/stores/useAppStore';

const App = () => {
  const theme = useAppStore((state) => state.theme);

  // Side effect: the "dark" class on <html> switches the colors in index.css
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <Toaster>
      <div className='flex min-h-svh flex-col'>
        <Navbar />
        <main className='flex-1 pb-20'>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
        <footer className='border-t py-6 text-center text-sm text-muted-foreground'>
          Mawid, a React training project. Doctors and clinics are sample data.
        </footer>
      </div>
      <ScrollRestoration />
    </Toaster>
  );
};

export default App;
