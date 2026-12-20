import { format, parseISO } from 'date-fns';
import { Link } from 'react-router';
import LinkButton from '@/components/LinkButton';
import { Button } from '@/components/ui/button';
import { formatTime, isPastVisit } from '@/lib/dates';
import { cn } from '@/lib/utils';

const AppointmentCard = ({ appointment, doctor, onCancel }) => {
  const date = parseISO(appointment.date);
  const isPast = isPastVisit(appointment.date, appointment.time);

  return (
    <article className='flex overflow-hidden rounded-lg border bg-card'>
      {/* Calendar leaf */}
      <time
        dateTime={`${appointment.date}T${appointment.time}`}
        className={cn(
          'flex w-24 shrink-0 flex-col items-center justify-center bg-gauze px-2 py-4 text-center sm:w-32',
          isPast && 'bg-muted text-muted-foreground',
        )}>
        <span className='text-sm'>{format(date, 'EEEE')}</span>
        <span className='text-4xl title-wide sm:text-5xl'>{format(date, 'd')}</span>
        <span className='text-sm'>{format(date, 'MMM yyyy')}</span>
        <span className='mt-2 text-sm font-semibold'>{formatTime(appointment.time)}</span>
      </time>

      <div className='flex min-w-0 flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5'>
        <div className='min-w-0'>
          <h3 className='text-lg font-semibold'>
            {doctor ? (
              <Link
                to={`/doctors/${doctor.id}`}
                className='underline-offset-4 hover:underline'>
                {doctor.name}
              </Link>
            ) : (
              'Doctor no longer listed'
            )}
          </h3>
          {doctor && (
            <p className='text-sm text-muted-foreground'>
              {doctor.specialty}, {doctor.clinic}
            </p>
          )}
          <p className='mt-2 text-sm'>For {appointment.patientName}</p>
          <p className='text-sm break-words text-muted-foreground'>
            {appointment.phone}, {appointment.email}
          </p>
          {appointment.note && (
            <p className='mt-2 text-sm break-words'>{appointment.note}</p>
          )}
        </div>

        <div className='flex flex-wrap gap-2 sm:flex-col'>
          {!isPast && (
            <LinkButton
              to={`/appointments/${appointment.id}/edit`}
              variant='outline'
              size='sm'>
              Reschedule
            </LinkButton>
          )}
          <Button variant='destructive' size='sm' onClick={onCancel}>
            {isPast ? 'Delete' : 'Cancel visit'}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default AppointmentCard;
