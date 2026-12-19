import SlowServerNote from '@/components/SlowServerNote';
import { Skeleton } from '@/components/ui/skeleton';

// Same grid and card shape as the real list, so the page does not jump
const DoctorsSkeleton = () => {
  return (
    <div role='status'>
      <span className='sr-only'>Loading doctors...</span>
      <SlowServerNote />
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {[1, 2, 3, 4, 5, 6].map((number) => (
          <div key={number} className='rounded-lg border bg-card p-4'>
            <div className='flex gap-4'>
              <Skeleton className='size-24' />
              <div className='flex-1 space-y-2'>
                <Skeleton className='h-5 w-3/4' />
                <Skeleton className='h-4 w-1/2' />
              </div>
            </div>
            <Skeleton className='my-4 h-12' />
            <Skeleton className='h-6' />
            <Skeleton className='mt-4 h-10' />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsSkeleton;
