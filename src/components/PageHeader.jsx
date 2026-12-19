// Blue band at the top of every page. The first page content sits under it.
const PageHeader = ({ title, description, children }) => {
  return (
    <div className='bg-gauze'>
      <div className='mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6'>
        {/* React 19 moves <title> to the document head */}
        <title>{`${title} | Mawid`}</title>
        <h1 className='text-3xl title-wide sm:text-4xl'>{title}</h1>
        {description && <p className='mt-3 max-w-xl text-base'>{description}</p>}
        {children}
      </div>
    </div>
  );
};

export default PageHeader;
