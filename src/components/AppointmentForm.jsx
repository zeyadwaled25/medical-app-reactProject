import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import FormField from '@/components/FormField';
import WeekStrip from '@/components/WeekStrip';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import { formatTime, getToday, getWeekDay, isPastVisit, listDays } from '@/lib/dates';
import { emailRules, nameRules, phoneRules } from '@/lib/validation';

// Used by BookAppointmentPage (POST) and EditAppointmentPage (PUT).
// The page decides what "onSave" does with the valid data.
const AppointmentForm = ({ doctors, defaultValues, submitLabel, onSave }) => {
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur', defaultValues });

  // Re-render when the doctor changes, to show their days and times
  const doctorId = useWatch({ control, name: 'doctorId' });
  const selectedDoctor = doctors.find((doctor) => doctor.id === doctorId);

  const submitLogic = async (data) => {
    setServerError(null);
    try {
      await onSave({
        ...data,
        patientName: data.patientName.trim(),
        note: data.note.trim(),
      });
    } catch (error) {
      setServerError(error.message);
    }
  };

  const validateDate = (date) => {
    if (date < getToday()) return 'Choose today or a later date';
    if (selectedDoctor && !selectedDoctor.workingDays.includes(getWeekDay(date))) {
      return `${selectedDoctor.name} works on ${listDays(selectedDoctor.workingDays)}`;
    }
    return true;
  };

  const validateTime = (time) => {
    const date = getValues('date');
    if (date === getToday() && isPastVisit(date, time)) {
      return 'This time has passed today, choose a later one';
    }
    return true;
  };

  return (
    <form noValidate onSubmit={handleSubmit(submitLogic)} className='space-y-10'>
      <fieldset className='space-y-5'>
        <legend className='mb-4 text-xl font-semibold'>Visit</legend>

        <FormField id='doctorId' label='Doctor' error={errors.doctorId}>
          <NativeSelect
            id='doctorId'
            className='w-full'
            aria-invalid={Boolean(errors.doctorId)}
            aria-describedby='doctorId-error'
            {...register('doctorId', {
              required: 'Choose a doctor',
              onChange: () => {
                // The old time and date may not suit the new doctor
                setValue('time', '');
                if (getValues('date')) trigger('date');
              },
            })}>
            <NativeSelectOption value=''>Choose a doctor</NativeSelectOption>
            {doctors.map((doctor) => (
              <NativeSelectOption key={doctor.id} value={doctor.id}>
                {doctor.name}, {doctor.specialty}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>

        {selectedDoctor && <WeekStrip workingDays={selectedDoctor.workingDays} />}

        <FormField id='date' label='Date' error={errors.date}>
          <Input
            id='date'
            type='date'
            min={getToday()}
            aria-invalid={Boolean(errors.date)}
            aria-describedby='date-error'
            {...register('date', { required: 'Choose a date', validate: validateDate })}
          />
        </FormField>

        <div role='radiogroup' aria-labelledby='time-label' aria-describedby='time-error'>
          <p id='time-label' className='mb-2 text-sm font-medium'>
            Time
          </p>
          {selectedDoctor ? (
            <div className='flex flex-wrap gap-2'>
              {selectedDoctor.slots.map((slot) => (
                <label key={slot} className='cursor-pointer'>
                  <input
                    type='radio'
                    value={slot}
                    className='peer sr-only'
                    {...register('time', {
                      required: 'Choose a time',
                      validate: validateTime,
                    })}
                  />
                  <span className='block rounded-md border border-input bg-card px-3 py-2 text-sm peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring'>
                    {formatTime(slot)}
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>
              Choose a doctor to see the times.
            </p>
          )}
          <FieldError id='time-error' className='mt-2'>
            {errors.time?.message}
          </FieldError>
        </div>
      </fieldset>

      <fieldset className='space-y-5'>
        <legend className='mb-4 text-xl font-semibold'>Patient</legend>

        <FormField id='patientName' label='Full name' error={errors.patientName}>
          <Input
            id='patientName'
            autoComplete='name'
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby='patientName-error'
            {...register('patientName', nameRules)}
          />
        </FormField>

        <div className='grid gap-5 sm:grid-cols-2'>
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
        </div>

        <FormField
          id='note'
          label='Note for the doctor (optional)'
          hint='Symptoms, allergies or current medicine. Up to 300 characters.'
          error={errors.note}>
          <Textarea
            id='note'
            aria-invalid={Boolean(errors.note)}
            aria-describedby='note-error'
            {...register('note', {
              maxLength: { value: 300, message: 'Keep the note under 300 characters' },
            })}
          />
        </FormField>
      </fieldset>

      {serverError && (
        <Alert variant='destructive'>
          <AlertTitle>The appointment was not saved</AlertTitle>
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      <Button type='submit' size='lg' disabled={isSubmitting} className='max-sm:w-full'>
        {isSubmitting ? 'Saving...' : submitLabel}
      </Button>
    </form>
  );
};

export default AppointmentForm;
