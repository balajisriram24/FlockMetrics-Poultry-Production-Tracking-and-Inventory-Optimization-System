/**
 * Enhanced Navbar Component
 */
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { colors, spacing } from '../styles/theme'

export default function EnhancedNavbar({ onMenuToggle }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true')
  const navigate = useNavigate()
  const user = localStorage.getItem('user')

  const handleLogout = () => {
    localStorage.removeItem('user')
    setProfileOpen(false)
    navigate('/login')
  }

  const toggleProfile = (e) => {
    e.stopPropagation()
    setProfileOpen(!profileOpen)
  }

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode)
    // Apply dark mode styling
    if (newDarkMode) {
      document.documentElement.style.colorScheme = 'dark'
      document.body.style.background = '#121212'
      document.body.style.color = '#FFFFFF'
    } else {
      document.documentElement.style.colorScheme = 'light'
      document.body.style.background = '#FFFFFF'
      document.body.style.color = '#000000'
    }
  }

  // Get dynamic colors based on dark mode
  const getNavbarStyles = () => {
    if (darkMode) {
      return {
        background: '#1E1E1E',
        text: '#FFFFFF',
        border: '#333333',
        light: '#2A2A2A',
        lightText: '#FFFFFF'
      }
    }
    return {
      background: colors.white,
      text: colors.dark,
      border: colors.border,
      light: colors.light,
      lightText: colors.dark
    }
  }

  const navbarStyles = getNavbarStyles()

  // Close profile when clicking outside
  useEffect(() => {
    if (!profileOpen) return
    const handleClick = () => setProfileOpen(false)
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [profileOpen])

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: navbarStyles.background,
      borderBottom: `1px solid ${navbarStyles.border}`,
      padding: `${spacing.md} ${spacing.xl}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 1000,
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      height: '60px',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: spacing.xl }}>
        {/* Menu Toggle Button - Always Visible */}
        <button
          onClick={onMenuToggle}
          style={{
            background: navbarStyles.light,
            border: `1px solid ${navbarStyles.border}`,
            fontSize: '20px',
            cursor: 'pointer',
            color: colors.primary,
            padding: `${spacing.sm} ${spacing.md}`,
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            transition: 'all 0.2s ease',
            fontWeight: 'bold'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = colors.primary
            e.currentTarget.style.color = colors.white
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = navbarStyles.light
            e.currentTarget.style.color = colors.primary
          }}
        >
          ≡
        </button>

        {/* Logo */}
        <Link
          to="/"
          style={{
            textDecoration: 'none',
            color: colors.primary,
            fontWeight: 700,
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: spacing.sm
          }}
        >
          Poultry Farm
        </Link>
      </div>

      {/* Right Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: spacing.xl, justifyContent: 'flex-end' }}>
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search..."
          style={{
            width: '220px',
            padding: `${spacing.sm} ${spacing.md}`,
            border: `1px solid ${navbarStyles.border}`,
            borderRadius: '6px',
            fontSize: '13px',
            background: navbarStyles.light,
            color: navbarStyles.lightText,
            transition: 'all 0.3s ease'
          }}
        />

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '14px',
            cursor: 'pointer',
            color: navbarStyles.text,
            fontWeight: 600,
            transition: 'color 0.3s ease'
          }}
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>

        {/* Notifications */}
        <button style={{
          background: 'none',
          border: 'none',
          fontSize: '13px',
          cursor: 'pointer',
          color: navbarStyles.text,
          position: 'relative',
          fontWeight: 600,
          transition: 'color 0.3s ease'
        }}>
          Notify
          <span style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            background: colors.danger,
            color: colors.white,
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            3
          </span>
        </button>

        {/* User Profile */}
        {user ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={toggleProfile}
              style={{
                background: colors.primary,
                border: 'none',
                color: colors.white,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                transition: 'background 0.2s'
              }}
            >
              U
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div style={{
                position: 'absolute',
                top: '50px',
                right: 0,
                background: navbarStyles.background,
                border: `1px solid ${navbarStyles.border}`,
                borderRadius: '6px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                zIndex: 1001,
                minWidth: '150px',
                transition: 'all 0.3s ease'
              }}>
                <Link
                  to="/profile"
                  onClick={() => setProfileOpen(false)}
                  style={{
                    display: 'block',
                    padding: `${spacing.md} ${spacing.lg}`,
                    textDecoration: 'none',
                    color: navbarStyles.text,
                    borderBottom: `1px solid ${navbarStyles.border}`,
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = navbarStyles.light}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  Profile
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setProfileOpen(false)}
                  style={{
                    display: 'block',
                    padding: `${spacing.md} ${spacing.lg}`,
                    textDecoration: 'none',
                    color: navbarStyles.text,
                    borderBottom: `1px solid ${navbarStyles.border}`,
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = navbarStyles.light}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: `${spacing.md} ${spacing.lg}`,
                    border: 'none',
                    background: navbarStyles.light,
                    color: colors.danger,
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: 500,
                    borderRadius: '0 0 6px 6px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = 0.8}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = 1}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: spacing.lg, alignItems: 'center' }}>
            <Link
              to="/login"
              style={{
                textDecoration: 'none',
                color: colors.primary,
                background: colors.white,
                padding: `${spacing.sm} ${spacing.lg}`,
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 600,
                border: `2px solid ${colors.primary}`,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.light
                e.currentTarget.style.color = colors.primary
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = colors.white
              }}
            >
              Login
            </Link>
            <Link
              to="/register"
              style={{
                textDecoration: 'none',
                color: colors.white,
                background: colors.primary,
                padding: `${spacing.sm} ${spacing.lg}`,
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 600,
                border: `2px solid ${colors.primary}`,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#1b5e20'
                e.currentTarget.style.borderColor = '#1b5e20'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = colors.primary
                e.currentTarget.style.borderColor = colors.primary
              }}
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
