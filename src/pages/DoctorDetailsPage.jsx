import { useParams } from 'react-router';
import ErrorMessage from '@/components/ErrorMessage';
import FavoriteButton from '@/components/FavoriteButton';
import LinkButton from '@/components/LinkButton';
import PageHeader from '@/components/PageHeader';
import PageSkeleton from '@/components/PageSkeleton';
import WeekStrip from '@/components/WeekStrip';
import { Badge } from '@/components/ui/badge';
import { useFetch } from '@/hooks/useFetch';
import { formatTime } from '@/lib/dates';
import { getDoctorById } from '@/services/api';

const DoctorDetailsPage = () => {
  // Dynamic segment from the route "doctors/:id"
  const { id } = useParams();
  const { data: doctor, loading, error, reload } = useFetch(getDoctorById, id);

  if (loading) return <PageSkeleton />;

  if (error) {
    return (
      <ErrorMessage title='Doctor could not be loaded' error={error} onRetry={reload} />
    );
  }

  return (
    <>
      <PageHeader
        title={doctor.name}
        description={`${doctor.specialty} in ${doctor.clinic}`}
      />

      <div className='mx-auto grid max-w-6xl gap-8 px-4 pt-8 sm:px-6 md:grid-cols-[16rem_1fr] md:gap-12'>
        <img
          src={`${import.meta.env.BASE_URL}${doctor.image}`}
          alt={`Portrait of ${doctor.name}`}
          width='256'
          height='256'
          className='w-40 rounded-lg md:w-full'
        />

        <div className='max-w-xl space-y-8'>
          <section>
            <h2 className='text-xl font-semibold'>About</h2>
            <p className='mt-2 leading-relaxed'>{doctor.description}</p>
            <p className='mt-2 text-muted-foreground'>
              {doctor.experienceYears} years of experience
            </p>
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold'>Working days</h2>
            <WeekStrip workingDays={doctor.workingDays} />
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold'>Visit times</h2>
            <ul className='flex flex-wrap gap-2'>
              {doctor.slots.map((slot) => (
                <li key={slot}>
                  <Badge variant='outline' className='h-8 text-sm'>
                    {formatTime(slot)}
                  </Badge>
                </li>
              ))}
            </ul>
          </section>

          <div className='flex items-center gap-2'>
            <LinkButton to={`/book?doctorId=${doctor.id}`} size='lg'>
              Book a visit
            </LinkButton>
            <LinkButton to='/' variant='ghost' size='lg'>
              All doctors
            </LinkButton>
            <FavoriteButton doctor={doctor} />
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorDetailsPage;
