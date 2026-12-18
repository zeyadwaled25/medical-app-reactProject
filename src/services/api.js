import axios from 'axios';

// One Axios instance, so the base URL is written in a single place
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
  // Long enough for the free hosting plan, which needs about a minute to wake up
  timeout: 90000,
});

// Response interceptor: turn technical errors into messages the user understands
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.message =
        'The server is not responding. Check that the API is running, then try again.';
    } else if (error.response.status === 404) {
      error.message = 'This record does not exist. It may have been removed.';
    } else {
      error.message = 'The server could not complete the request. Try again in a moment.';
    }
    return Promise.reject(error);
  },
);

// Doctors
export const getDoctors = async () => {
  const { data } = await api.get('/doctors');
  return data;
};

export const getDoctorById = async (id) => {
  const { data } = await api.get(`/doctors/${id}`);
  return data;
};

// Appointments
export const getAppointments = async () => {
  const { data } = await api.get('/appointments');
  return data;
};

export const getAppointmentById = async (id) => {
  const { data } = await api.get(`/appointments/${id}`);
  return data;
};

export const createAppointment = async (appointment) => {
  const { data } = await api.post('/appointments', appointment);
  return data;
};

export const updateAppointment = async (id, appointment) => {
  const { data } = await api.put(`/appointments/${id}`, appointment);
  return data;
};

export const deleteAppointment = async (id) => {
  await api.delete(`/appointments/${id}`);
};
