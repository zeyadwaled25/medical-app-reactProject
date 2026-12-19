import SlowServerNote from '@/components/SlowServerNote';
import { Skeleton } from '@/components/ui/skeleton';

// Loading state for the details, form and list pages
const PageSkeleton = () => {
  return (
    <div role='status' className='mx-auto max-w-6xl px-4 pt-10 sm:px-6'>
      <span className='sr-only'>Loading...</span>
      <SlowServerNote />
      <Skeleton className='h-10 w-64 max-w-full' />
      <Skeleton className='mt-8 h-32 w-full' />
      <Skeleton className='mt-4 h-32 w-full' />
    </div>
  );
};

export default PageSkeleton;
