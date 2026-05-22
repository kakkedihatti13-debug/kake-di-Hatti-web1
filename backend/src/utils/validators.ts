export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/; // Indian phone numbers
  return phoneRegex.test(phone.replace(/\D/g, ''));
};

export const validateOTP = (otp: string): boolean => {
  return /^\d{6}$/.test(otp);
};
