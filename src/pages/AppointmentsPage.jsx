import { CalendarAdd01Icon } from '@hugeicons/core-free-icons';
import { useState } from 'react';
import AppointmentCard from '@/components/AppointmentCard';
import CancelDialog from '@/components/CancelDialog';
import ErrorMessage from '@/components/ErrorMessage';
import LinkButton from '@/components/LinkButton';
import PageHeader from '@/components/PageHeader';
import PageMessage from '@/components/PageMessage';
import PageSkeleton from '@/components/PageSkeleton';
import { toast } from '@/components/ui/toast';
import { useFetch } from '@/hooks/useFetch';
import { isPastVisit } from '@/lib/dates';
import { deleteAppointment, getAppointments, getDoctors } from '@/services/api';

const AppointmentsPage = () => {
  const appointmentsRequest = useFetch(getAppointments);
  const doctorsRequest = useFetch(getDoctors);

  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const { id } = selectedAppointment;
    try {
      setIsDeleting(true);
      await deleteAppointment(id);
      // Update the list on screen without another GET request
      appointmentsRequest.setData((prev) => prev.filter((item) => item.id !== id));
      toast.add({ type: 'success', title: 'Visit removed' });
    } catch (error) {
      toast.add({
        type: 'error',
        title: 'Visit was not removed',
        description: error.message,
      });
    } finally {
      setIsDeleting(false);
      setSelectedAppointment(null);
    }
  };

  if (appointmentsRequest.loading || doctorsRequest.loading) return <PageSkeleton />;

  const error = appointmentsRequest.error || doctorsRequest.error;
  if (error) {
    return (
      <ErrorMessage
        title='Appointments could not be loaded'
        error={error}
        onRetry={() => {
          appointmentsRequest.reload();
          doctorsRequest.reload();
        }}
      />
    );
  }

  const appointments = [...appointmentsRequest.data].sort((a, b) =>
    `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
  );
  const groups = [
    {
      title: 'Upcoming',
      items: appointments.filter((item) => !isPastVisit(item.date, item.time)),
    },
    {
      title: 'Past',
      items: appointments.filter((item) => isPastVisit(item.date, item.time)).reverse(),
    },
  ];

  return (
    <>
      <PageHeader title='My appointments'>
        <LinkButton to='/book' className='mt-5'>
          Book a visit
        </LinkButton>
      </PageHeader>

      <div className='mx-auto max-w-6xl space-y-10 px-4 pt-8 sm:px-6'>
        {appointments.length === 0 && (
          <PageMessage
            icon={CalendarAdd01Icon}
            title='You have no appointments'
            description='Choose a doctor and a day, and your visit will appear here.'>
            <LinkButton to='/'>Find a doctor</LinkButton>
          </PageMessage>
        )}

        {groups.map(
          (group) =>
            group.items.length > 0 && (
              <section key={group.title}>
                <h2 className='mb-4 text-xl font-semibold'>{group.title}</h2>
                <div className='space-y-4'>
                  {group.items.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      doctor={doctorsRequest.data.find(
                        (doctor) => doctor.id === appointment.doctorId,
                      )}
                      onCancel={() => setSelectedAppointment(appointment)}
                    />
                  ))}
                </div>
              </section>
            ),
        )}
      </div>

      <CancelDialog
        appointment={selectedAppointment}
        isDeleting={isDeleting}
        onClose={() => setSelectedAppointment(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default AppointmentsPage;
