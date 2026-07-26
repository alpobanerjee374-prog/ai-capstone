import { useState } from 'react'
import './App.css'

const initialSettings = {
  fullName: 'Alicia Chen',
  email: 'alicia@example.com',
  notifications: true,
  compactView: false,
  theme: 'dark',
  language: 'English',
  timezone: 'UTC',
}

function App() {
  const [settings, setSettings] = useState(initialSettings)
  const [savedMessage, setSavedMessage] = useState('')

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value

    setSettings((current) => ({ ...current, [name]: nextValue }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSavedMessage(`Settings saved for ${settings.fullName}.`)
  }

  return (
    <main className="settings-page">
      <section className="settings-card">
        <div className="settings-header">
          <p className="eyebrow">Preferences</p>
          <h1>Account settings</h1>
          <p>Adjust your profile details and how you want the experience to feel.</p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              <span>Full name</span>
              <input
                type="text"
                name="fullName"
                value={settings.fullName}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Email address</span>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Theme</span>
              <select name="theme" value={settings.theme} onChange={handleChange}>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </label>

            <label>
              <span>Language</span>
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
              >
                <option value="English">English</option>
                <option value="Español">Español</option>
                <option value="Français">Français</option>
              </select>
            </label>

            <label>
              <span>Timezone</span>
              <input
                type="text"
                name="timezone"
                value={settings.timezone}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="toggle-group">
            <label className="toggle-row">
              <input
                type="checkbox"
                name="notifications"
                checked={settings.notifications}
                onChange={handleChange}
              />
              <span>Enable notifications</span>
            </label>

            <label className="toggle-row">
              <input
                type="checkbox"
                name="compactView"
                checked={settings.compactView}
                onChange={handleChange}
              />
              <span>Use compact view</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit">Save changes</button>
            {savedMessage ? <p className="status-message">{savedMessage}</p> : null}
          </div>
        </form>
      </section>

      <aside className="preview-card" aria-label="Settings preview">
        <h2>Preview</h2>
        <ul>
          <li>
            <strong>Name:</strong> {settings.fullName}
          </li>
          <li>
            <strong>Theme:</strong> {settings.theme}
          </li>
          <li>
            <strong>Language:</strong> {settings.language}
          </li>
          <li>
            <strong>Notifications:</strong> {settings.notifications ? 'On' : 'Off'}
          </li>
        </ul>
      </aside>
    </main>
  )
}

export default App
