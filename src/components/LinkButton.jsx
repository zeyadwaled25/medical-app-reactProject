import { Link } from 'react-router';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// A router <Link> that looks like a <Button>
const LinkButton = ({ variant, size, className, ...props }) => {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
};

export default LinkButton;
