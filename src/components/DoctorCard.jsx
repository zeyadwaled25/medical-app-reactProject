import FavoriteButton from '@/components/FavoriteButton';
import LinkButton from '@/components/LinkButton';
import WeekStrip from '@/components/WeekStrip';

const DoctorCard = ({ doctor }) => {
  return (
    <article className='flex flex-col rounded-lg border bg-card p-4'>
      <div className='flex gap-4'>
        <img
          src={`${import.meta.env.BASE_URL}${doctor.image}`}
          alt=''
          width='96'
          height='96'
          className='size-24 rounded-md object-cover'
        />
        <div className='min-w-0 flex-1'>
          <h2 className='text-lg leading-snug font-semibold'>{doctor.name}</h2>
          <p className='mt-1 text-sm'>{doctor.specialty}</p>
          <p className='text-sm text-muted-foreground'>{doctor.clinic}</p>
        </div>
        <FavoriteButton doctor={doctor} className='-mt-2 -mr-2' />
      </div>

      <p className='my-4 text-sm leading-relaxed text-muted-foreground'>
        {doctor.description}
      </p>

      <div className='mt-auto space-y-4'>
        <WeekStrip workingDays={doctor.workingDays} />
        <div className='grid grid-cols-2 gap-2'>
          <LinkButton
            to={`/doctors/${doctor.id}`}
            aria-label={`View details of ${doctor.name}`}
            variant='outline'>
            View details
          </LinkButton>
          <LinkButton
            to={`/book?doctorId=${doctor.id}`}
            aria-label={`Book a visit with ${doctor.name}`}>
            Book a visit
          </LinkButton>
        </div>
      </div>
    </article>
  );
};

export default DoctorCard;
