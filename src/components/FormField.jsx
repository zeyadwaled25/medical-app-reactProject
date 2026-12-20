import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';

// Label + control + hint + error message, used by every form
const FormField = ({ id, label, hint, error, children }) => {
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      {hint && !error && <FieldDescription>{hint}</FieldDescription>}
      <FieldError id={`${id}-error`}>{error?.message}</FieldError>
    </Field>
  );
};

export default FormField;
