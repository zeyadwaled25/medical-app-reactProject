import { useEffect, useState } from 'react';

// The free hosting plan stops the API when nobody uses it, and starting it takes about a minute.
// After 5 seconds of loading, tell the user why they are waiting.
const SlowServerNote = () => {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!isSlow) return null;

  return (
    <p className='mb-6 text-sm text-muted-foreground'>
      The server is starting. The first visit can take about a minute.
    </p>
  );
};

export default SlowServerNote;
