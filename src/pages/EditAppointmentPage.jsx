import { useNavigate, useParams } from 'react-router';
import AppointmentForm from '@/components/AppointmentForm';
import ErrorMessage from '@/components/ErrorMessage';
import LinkButton from '@/components/LinkButton';
import PageHeader from '@/components/PageHeader';
import PageSkeleton from '@/components/PageSkeleton';
import { toast } from '@/components/ui/toast';
import { useFetch } from '@/hooks/useFetch';
import { formatDate, formatTime } from '@/lib/dates';
import { getAppointmentById, getDoctors, updateAppointment } from '@/services/api';

const EditAppointmentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctorsRequest = useFetch(getDoctors);
  const appointmentRequest = useFetch(getAppointmentById, id);

  const handleSave = async (changes) => {
    // PUT replaces the whole record, so send the old fields with the new ones
    await updateAppointment(id, { ...appointmentRequest.data, ...changes });
    toast.add({
      type: 'success',
      title: 'Visit updated',
      description: `${formatDate(changes.date)} at ${formatTime(changes.time)}`,
    });
    navigate('/appointments');
  };

  if (doctorsRequest.loading || appointmentRequest.loading) return <PageSkeleton />;

  const error = appointmentRequest.error || doctorsRequest.error;
  if (error) {
    return (
      <ErrorMessage
        title='The appointment could not be loaded'
        error={error}
        onRetry={() => {
          doctorsRequest.reload();
          appointmentRequest.reload();
        }}
      />
    );
  }

  return (
    <>
      <PageHeader title='Reschedule or edit visit' />
      <div className='mx-auto max-w-6xl px-4 pt-8 sm:px-6'>
        <div className='max-w-xl'>
          <AppointmentForm
            doctors={doctorsRequest.data}
            defaultValues={appointmentRequest.data}
            submitLabel='Save changes'
            onSave={handleSave}
          />
          <LinkButton to='/appointments' variant='link' className='mt-3 px-0'>
            Go back without saving
          </LinkButton>
        </div>
      </div>
    </>
  );
};

export default EditAppointmentPage;
