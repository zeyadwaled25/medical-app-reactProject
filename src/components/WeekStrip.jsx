import { WEEK_DAYS, listDays } from '@/lib/dates';
import { cn } from '@/lib/utils';

// Seven days in a row, with the doctor's working days filled in
const WeekStrip = ({ workingDays }) => {
  return (
    <div
      role='img'
      aria-label={`Works on ${listDays(workingDays)}`}
      className='flex gap-1'>
      {WEEK_DAYS.map((day) => (
        <span
          key={day.short}
          className={cn(
            'flex-1 rounded-sm py-1 text-center text-xs text-muted-foreground',
            workingDays.includes(day.short) &&
              'bg-accent font-semibold text-accent-foreground',
          )}>
          {day.short}
        </span>
      ))}
    </div>
  );
};

export default WeekStrip;
