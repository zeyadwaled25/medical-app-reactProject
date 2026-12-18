import { useEffect, useState } from 'react';

// Runs a GET function from services/api.js and tracks its loading and error states.
// Example: const { data, loading, error, reload } = useFetch(getDoctorById, id);
export const useFetch = (request, param) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // If the page closes or the param changes, ignore the old response
    let ignore = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await request(param);
        if (!ignore) setData(result);
      } catch (error) {
        if (!ignore) setError(error);
      } finally {
        if (!ignore) setLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [request, param, attempt]);

  // Changing "attempt" runs the effect again
  const reload = () => setAttempt((prev) => prev + 1);

  return { data, setData, loading, error, reload };
};
