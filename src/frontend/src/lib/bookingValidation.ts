interface BookingFormData {
  parentName: string;
  email: string;
  phone: string;
  childAge?: string;
  message?: string;
}

interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateBookingForm(data: BookingFormData): ValidationResult {
  // Check parent name
  if (!data.parentName || data.parentName.trim().length === 0) {
    return {
      isValid: false,
      error: 'Please enter parent/guardian name'
    };
  }

  // Check that at least email or phone is provided
  if (!data.email && !data.phone) {
    return {
      isValid: false,
      error: 'Please provide either an email address or phone number'
    };
  }

  // Validate email format if provided
  if (data.email && data.email.trim().length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        isValid: false,
        error: 'Please enter a valid email address'
      };
    }
  }

  return { isValid: true };
}
