import { HugeiconsIcon } from '@hugeicons/react';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

// Shared look for the error, empty and not-found states.
// Buttons or links are passed as children.
const PageMessage = ({ icon, title, description, children, ...props }) => {
  return (
    <Empty className='py-16' {...props}>
      <EmptyHeader>
        <EmptyMedia className='text-ring'>
          <HugeiconsIcon icon={icon} className='size-12' strokeWidth={1.5} />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>{children}</EmptyContent>
    </Empty>
  );
};

export default PageMessage;
