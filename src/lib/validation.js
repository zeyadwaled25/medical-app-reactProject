// React Hook Form rules shared by the booking form and the profile form

export const nameRules = {
  required: 'Enter the full name',
  validate: (value) => value.trim().length >= 3 || 'The name needs at least 3 letters',
};

export const emailRules = {
  required: 'Enter an email address',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter an email like name@example.com',
  },
};

export const phoneRules = {
  required: 'Enter a mobile number',
  pattern: {
    value: /^01[0125]\d{8}$/,
    message: 'Enter an 11 digit Egyptian mobile number, like 01012345678',
  },
};
