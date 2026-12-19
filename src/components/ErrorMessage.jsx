import { WifiDisconnected01Icon } from '@hugeicons/core-free-icons';
import LinkButton from '@/components/LinkButton';
import PageMessage from '@/components/PageMessage';
import { Button } from '@/components/ui/button';

const ErrorMessage = ({ title, error, onRetry }) => {
  // Trying again helps with a network problem, not with a record that does not exist
  const isNotFound = error.response?.status === 404;

  return (
    <PageMessage
      role='alert'
      icon={WifiDisconnected01Icon}
      title={title}
      description={error.message}>
      {isNotFound ? (
        <LinkButton to='/'>Go to doctors</LinkButton>
      ) : (
        <Button onClick={onRetry}>Try again</Button>
      )}
    </PageMessage>
  );
};

export default ErrorMessage;
