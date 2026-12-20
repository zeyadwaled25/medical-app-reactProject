import { useNavigate, useSearchParams } from 'react-router';
import AppointmentForm from '@/components/AppointmentForm';
import ErrorMessage from '@/components/ErrorMessage';
import PageHeader from '@/components/PageHeader';
import PageSkeleton from '@/components/PageSkeleton';
import { toast } from '@/components/ui/toast';
import { useFetch } from '@/hooks/useFetch';
import { formatDate, formatTime } from '@/lib/dates';
import { createAppointment, getDoctors } from '@/services/api';
import { useAppStore } from '@/stores/useAppStore';

const BookAppointmentPage = () => {
  const navigate = useNavigate();
  // "Book a visit" links open /book?doctorId=3, so the doctor is already chosen
  const [searchParams] = useSearchParams();
  const profile = useAppStore((state) => state.profile);
  const { data: doctors, loading, error, reload } = useFetch(getDoctors);

  const handleSave = async (appointment) => {
    await createAppointment(appointment);
    toast.add({
      type: 'success',
      title: 'Visit booked',
      description: `${formatDate(appointment.date)} at ${formatTime(appointment.time)}`,
    });
    navigate('/appointments');
  };

  if (loading) return <PageSkeleton />;

  if (error) {
    return (
      <ErrorMessage title='The form could not be loaded' error={error} onRetry={reload} />
    );
  }

  return (
    <>
      <PageHeader title='Book a visit' />
      <div className='mx-auto max-w-6xl px-4 pt-8 sm:px-6'>
        <div className='max-w-xl'>
          <AppointmentForm
            doctors={doctors}
            submitLabel='Book visit'
            onSave={handleSave}
            defaultValues={{
              doctorId: searchParams.get('doctorId') ?? '',
              date: '',
              time: '',
              patientName: profile.fullName,
              email: profile.email,
              phone: profile.phone,
              note: profile.visitNote,
            }}
          />
        </div>
      </div>
    </>
  );
};

export default BookAppointmentPage;
