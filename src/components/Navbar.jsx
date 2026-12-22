import {
  Calendar03Icon,
  Moon02Icon,
  Stethoscope02Icon,
  Sun03Icon,
  UserIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Link, NavLink } from 'react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/stores/useAppStore';

const links = [
  { to: '/', label: 'Doctors', icon: Stethoscope02Icon },
  { to: '/appointments', label: 'Appointments', icon: Calendar03Icon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
];

const Navbar = () => {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <header className='bg-gauze'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6'>
        <Link to='/' className='flex items-center gap-2 text-xl title-wide'>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt='' className='size-8' />
          <span className='max-sm:sr-only'>Mawid</span>
        </Link>

        <nav aria-label='Main' className='flex items-center gap-1'>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex h-10 items-center gap-2 rounded-md px-2.5 text-sm font-medium hover:bg-card/50 sm:px-3',
                  isActive && 'bg-card text-primary hover:bg-card',
                )
              }>
              <HugeiconsIcon icon={link.icon} className='size-4 max-sm:hidden' />
              {link.label}
            </NavLink>
          ))}
          <Button
            variant='ghost'
            size='icon'
            className='hover:bg-card/50'
            aria-label={theme === 'light' ? 'Use dark theme' : 'Use light theme'}
            onClick={toggleTheme}>
            <HugeiconsIcon icon={theme === 'light' ? Moon02Icon : Sun03Icon} />
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
