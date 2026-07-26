import { useState } from 'react'
import './App.css'

const initialFormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  theme: 'light',
  language: 'English',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name, value, formData) {
  switch (name) {
    case 'fullName':
      return value.trim() ? '' : 'Full name is required.'
    case 'email':
      return emailRegex.test(value.trim()) ? '' : 'Please enter a valid email address.'
    case 'password':
      return value.length >= 8 ? '' : 'Password must be at least 8 characters.'
    case 'confirmPassword':
      return value === formData.password ? '' : 'Passwords do not match.'
    default:
      return ''
  }
}

function validateForm(formData) {
  return {
    fullName: validateField('fullName', formData.fullName, formData),
    email: validateField('email', formData.email, formData),
    password: validateField('password', formData.password, formData),
    confirmPassword: validateField(
      'confirmPassword',
      formData.confirmPassword,
      formData
    ),
  }
}

function App() {
  const [formData, setFormData] = useState(initialFormValues)
  const [errors, setErrors] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [touched, setTouched] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  const updateField = (name, value, shouldTouch = false) => {
    setFormData((current) => {
      const nextValues = { ...current, [name]: value }
      setErrors(validateForm(nextValues))
      return nextValues
    })

    if (shouldTouch) {
      setTouched((current) => ({ ...current, [name]: true }))
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    updateField(name, value)
    setSuccessMessage('')
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    updateField(name, value, true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validatedErrors = validateForm(formData)
    setErrors(validatedErrors)
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
    })

    const isValid = Object.values(validatedErrors).every((error) => !error)
    if (isValid) {
      setSuccessMessage('Settings saved successfully.')
    } else {
      setSuccessMessage('')
    }
  }

  const isFormValid =
    formData.fullName.trim() &&
    formData.email.trim() &&
    formData.password.length >= 8 &&
    formData.confirmPassword === formData.password &&
    !errors.fullName &&
    !errors.email &&
    !errors.password &&
    !errors.confirmPassword

  return (
    <main className="app-shell">
      <section className="settings-card" aria-labelledby="settings-title">
        <header className="settings-header">
          <p className="eyebrow">Account Preferences</p>
          <h1 id="settings-title">Manage your account</h1>
          <p className="settings-intro">
            Update your personal details and choose how your workspace looks.
          </p>
        </header>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Alex Morgan"
                autoComplete="name"
              />
              {touched.fullName && errors.fullName ? (
                <p className="field-error">{errors.fullName}</p>
              ) : null}
            </div>

            <div className="field-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="alex@example.com"
                autoComplete="email"
              />
              {touched.email && errors.email ? (
                <p className="field-error">{errors.email}</p>
              ) : null}
            </div>

            <div className="field-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
              {touched.password && errors.password ? (
                <p className="field-error">{errors.password}</p>
              ) : null}
            </div>

            <div className="field-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
              {touched.confirmPassword && errors.confirmPassword ? (
                <p className="field-error">{errors.confirmPassword}</p>
              ) : null}
            </div>

            <div className="field-group">
              <label htmlFor="theme">Theme</label>
              <select
                id="theme"
                name="theme"
                value={formData.theme}
                onChange={handleChange}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="language">Language</label>
              <select
                id="language"
                name="language"
                value={formData.language}
                onChange={handleChange}
              >
                <option value="English">English</option>
                <option value="Español">Español</option>
                <option value="Français">Français</option>
              </select>
            </div>
          </div>

          {successMessage ? (
            <p className="success-message" role="status">
              {successMessage}
            </p>
          ) : null}

          <div className="form-actions">
            <button type="submit" className="save-button" disabled={!isFormValid}>
              Save
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default App
