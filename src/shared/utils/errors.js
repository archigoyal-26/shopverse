export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') =>
  error?.response?.data?.message || error?.message || fallback;

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
