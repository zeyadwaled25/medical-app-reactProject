import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import FormField from '@/components/FormField';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/toast';
import { emailRules, nameRules, phoneRules } from '@/lib/validation';
import { useAppStore } from '@/stores/useAppStore';

const ProfilePage = () => {
  const profile = useAppStore((state) => state.profile);
  const updateProfile = useAppStore((state) => state.updateProfile);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone,
    },
  });

  // Uncontrolled input: the DOM keeps the text, and we read it only on save
  const visitNoteRef = useRef(null);

  const saveDetails = (data) => {
    updateProfile({ ...data, fullName: data.fullName.trim() });
    toast.add({ type: 'success', title: 'Details saved' });
  };

  const saveVisitNote = () => {
    updateProfile({ visitNote: visitNoteRef.current.value.trim() });
    toast.add({ type: 'success', title: 'Note saved' });
  };

  return (
    <>
      <PageHeader
        title='Profile'
        description='Saved in this browser only, and used to fill in new bookings.'
      />

      <div className='mx-auto grid max-w-6xl gap-12 px-4 pt-8 sm:px-6 lg:grid-cols-2'>
        <form noValidate onSubmit={handleSubmit(saveDetails)} className='space-y-5'>
          <h2 className='text-xl font-semibold'>Your details</h2>

          <FormField id='fullName' label='Full name' error={errors.fullName}>
            <Input
              id='fullName'
              autoComplete='name'
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby='fullName-error'
              {...register('fullName', nameRules)}
            />
          </FormField>

          <FormField id='email' label='Email' error={errors.email}>
            <Input
              id='email'
              type='email'
              autoComplete='email'
              aria-invalid={Boolean(errors.email)}
              aria-describedby='email-error'
              {...register('email', emailRules)}
            />
          </FormField>

          <FormField id='phone' label='Mobile number' error={errors.phone}>
            <Input
              id='phone'
              type='tel'
              autoComplete='tel'
              aria-invalid={Boolean(errors.phone)}
              aria-describedby='phone-error'
              {...register('phone', phoneRules)}
            />
          </FormField>

          <Button type='submit'>Save details</Button>
        </form>

        <section className='space-y-5'>
          <h2 className='text-xl font-semibold'>Note for every visit</h2>
          <FormField
            id='visitNote'
            label='Allergies, chronic conditions or current medicine'
            hint='You can still change the note while booking.'>
            <Textarea
              id='visitNote'
              ref={visitNoteRef}
              defaultValue={profile.visitNote}
              maxLength={300}
            />
          </FormField>
          <Button onClick={saveVisitNote}>Save note</Button>
        </section>
      </div>
    </>
  );
};

export default ProfilePage;
