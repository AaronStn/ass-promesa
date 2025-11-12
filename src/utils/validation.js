export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^\+?[\d\s\-\(\)]+$/;
  return re.test(phone);
};

export const validateForm = (data, requiredFields = []) => {
  const errors = {};

  requiredFields.forEach(field => {
    if (!data[field]?.trim()) {
      errors[field] = `${field} es requerido`;
    }
  });

  if (data.email && !validateEmail(data.email)) {
    errors.email = 'Email inválido';
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = 'Teléfono inválido';
  }

  return errors;
};