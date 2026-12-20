import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { formatDate, formatTime, isPastVisit } from '@/lib/dates';

// Confirmation step before DELETE. It is open while an appointment is selected.
const CancelDialog = ({ appointment, isDeleting, onClose, onConfirm }) => {
  const isPast = appointment && isPastVisit(appointment.date, appointment.time);

  return (
    <AlertDialog open={Boolean(appointment)} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isPast ? 'Delete this past visit?' : 'Cancel this visit?'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {appointment &&
              `${appointment.patientName}, ${formatDate(appointment.date)} at ${formatTime(appointment.time)}. It will be removed from the list and cannot be restored.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <Button variant='destructive' disabled={isDeleting} onClick={onConfirm}>
            {isDeleting ? 'Removing...' : isPast ? 'Delete' : 'Cancel visit'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CancelDialog;
