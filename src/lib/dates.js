import { format, parseISO } from 'date-fns';

// The API stores dates as "2027-01-05", times as "13:30" and days as "Tue"

export const WEEK_DAYS = [
  { short: 'Sat', long: 'Saturday' },
  { short: 'Sun', long: 'Sunday' },
  { short: 'Mon', long: 'Monday' },
  { short: 'Tue', long: 'Tuesday' },
  { short: 'Wed', long: 'Wednesday' },
  { short: 'Thu', long: 'Thursday' },
  { short: 'Fri', long: 'Friday' },
];

export const getToday = () => format(new Date(), 'yyyy-MM-dd');

export const getWeekDay = (date) => format(parseISO(date), 'EEE');

export const isPastVisit = (date, time) => parseISO(`${date}T${time}`) < new Date();

export const formatDate = (date) => format(parseISO(date), 'EEEE, d MMMM yyyy');

export const formatTime = (time) => format(parseISO(`2000-01-01T${time}`), 'h:mm a');

export const listDays = (days) =>
  WEEK_DAYS.filter((day) => days.includes(day.short))
    .map((day) => day.long)
    .join(', ');
