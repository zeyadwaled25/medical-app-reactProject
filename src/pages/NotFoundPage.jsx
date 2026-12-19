import LinkButton from '@/components/LinkButton';
import PageHeader from '@/components/PageHeader';

const NotFoundPage = () => {
  return (
    <PageHeader
      title='404: this page does not exist'
      description='The address may be mistyped, or the page was moved.'>
      <div className='mt-6 flex flex-wrap gap-3 pb-6'>
        <LinkButton to='/'>Find a doctor</LinkButton>
        <LinkButton to='/appointments' variant='link'>
          See my appointments
        </LinkButton>
      </div>
    </PageHeader>
  );
};

export default NotFoundPage;
