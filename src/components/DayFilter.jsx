import { WEEK_DAYS } from '@/lib/dates';
import { cn } from '@/lib/utils';

// Pick one day to filter by, or press it again to clear it
const DayFilter = ({ selectedDay, onChange }) => {
  return (
    <div
      role='group'
      aria-label='Filter by visit day'
      className='grid grid-cols-7 gap-1 sm:gap-1.5'>
      {WEEK_DAYS.map((day) => {
        const isSelected = day.short === selectedDay;
        return (
          <button
            key={day.short}
            type='button'
            aria-pressed={isSelected}
            aria-label={day.long}
            onClick={() => onChange(isSelected ? '' : day.short)}
            className={cn(
              'h-12 cursor-pointer rounded-md bg-card text-sm font-semibold outline-none hover:bg-card/60 focus-visible:ring-3 focus-visible:ring-ring sm:text-base',
              isSelected && 'bg-primary text-primary-foreground hover:bg-primary',
            )}>
            {day.short}
          </button>
        );
      })}
    </div>
  );
};

export default DayFilter;
