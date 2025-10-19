import React, { useState } from 'react';

export default function App() {
  const initialFormState = {
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 1,
    requests: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Validate form fields
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Invalid email address.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\+?[\d\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number.';
    }
    if (!formData.date) newErrors.date = 'Date is required.';
    if (!formData.time) newErrors.time = 'Time is required.';
    if (formData.guests < 1 || formData.guests > 20)
      newErrors.guests = 'Number of guests must be between 1 and 20.';

    return newErrors;
  };

  // Handle input changes
  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = e => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log('Booking data submitted:', formData);
      setSubmitted(true);
      setFormData(initialFormState);
    } else {
      setSubmitted(false);
    }
  };

  // Basic styles
  const styles = {
    container: {
      maxWidth: '480px',
      margin: '1rem auto',
      fontFamily: 'Arial, sans-serif',
      padding: '1rem',
      border: '1px solid #ccc',
      borderRadius: '8px',
      backgroundColor: '#fffbe6',
    },
    heading: {
      textAlign: 'center',
      color: '#333',
    },
    formGroup: {
      marginBottom: '1rem',
    },
    label: {
      display: 'block',
      marginBottom: '0.25rem',
      fontWeight: 'bold',
      color: '#444',
    },
    input: {
      width: '100%',
      padding: '0.5rem',
      fontSize: '1rem',
      borderRadius: '4px',
      border: '1px solid #ccc',
      boxSizing: 'border-box',
    },
    textarea: {
      width: '100%',
      padding: '0.5rem',
      fontSize: '1rem',
      borderRadius: '4px',
      border: '1px solid #ccc',
      boxSizing: 'border-box',
      resize: 'vertical',
    },
    error: {
      color: 'red',
      fontSize: '0.875rem',
      marginTop: '0.25rem',
    },
    success: {
      color: 'green',
      fontWeight: 'bold',
      marginBottom: '1rem',
      textAlign: 'center',
    },
    button: {
      backgroundColor: '#f4b41a',
      color: '#000',
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '6px',
      fontSize: '1rem',
      cursor: 'pointer',
      width: '100%',
      fontWeight: 'bold',
    },
    buttonHover: {
      backgroundColor: '#d19e14',
    },
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Book a Table at Little Lemon</h1>

      {submitted && (
        <div role="alert" aria-live="assertive" style={styles.success}>
          Your booking was successfully submitted! Thank you.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-describedby="form-errors">
        <div style={styles.formGroup}>
          <label htmlFor="name" style={styles.label}>
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            style={styles.input}
            value={formData.name}
            onChange={handleChange}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
            required
          />
          {errors.name && (
            <span id="name-error" role="alert" style={styles.error}>
              {errors.name}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="email" style={styles.label}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            style={styles.input}
            value={formData.email}
            onChange={handleChange}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
            required
          />
          {errors.email && (
            <span id="email-error" role="alert" style={styles.error}>
              {errors.email}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="phone" style={styles.label}>
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            style={styles.input}
            value={formData.phone}
            onChange={handleChange}
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            required
          />
          {errors.phone && (
            <span id="phone-error" role="alert" style={styles.error}>
              {errors.phone}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="date" style={styles.label}>
            Booking Date *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            style={styles.input}
            value={formData.date}
            onChange={handleChange}
            aria-invalid={errors.date ? 'true' : 'false'}
            aria-describedby={errors.date ? 'date-error' : undefined}
            required
          />
          {errors.date && (
            <span id="date-error" role="alert" style={styles.error}>
              {errors.date}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="time" style={styles.label}>
            Booking Time *
          </label>
          <input
            id="time"
            name="time"
            type="time"
            style={styles.input}
            value={formData.time}
            onChange={handleChange}
            aria-invalid={errors.time ? 'true' : 'false'}
            aria-describedby={errors.time ? 'time-error' : undefined}
            required
          />
          {errors.time && (
            <span id="time-error" role="alert" style={styles.error}>
              {errors.time}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="guests" style={styles.label}>
            Number of Guests *
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            min="1"
            max="20"
            style={styles.input}
            value={formData.guests}
            onChange={handleChange}
            aria-invalid={errors.guests ? 'true' : 'false'}
            aria-describedby={errors.guests ? 'guests-error' : undefined}
            required
          />
          {errors.guests && (
            <span id="guests-error" role="alert" style={styles.error}>
              {errors.guests}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="requests" style={styles.label}>
            Special Requests
          </label>
          <textarea
            id="requests"
            name="requests"
            style={styles.textarea}
            value={formData.requests}
            onChange={handleChange}
            rows="3"
            placeholder="E.g., dietary requirements or seating preferences"
          ></textarea>
        </div>

        <button type="submit" style={styles.button}>
          Book Table
        </button>
      </form>
    </main>
  );
}
