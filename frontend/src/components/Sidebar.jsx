/**
 * Sidebar Navigation Component - Desktop Mode
 */
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { colors, spacing } from '../styles/theme'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Scan Tag', path: '/scan-tag' },
  { label: 'Animals', path: '/farm' },
  { label: 'Live Feed', path: '/live-feed' },
  { label: 'Sales', path: '/sales' },
  { label: 'Reports', path: '/reports' },
  { label: 'Vaccination', path: '/vaccination' },
  { label: 'Temperature', path: '/daily-temperature' },
  { label: 'Feed', path: '/feed' },
  { label: 'Water Usage', path: '/water' },
  { label: 'Subscription', path: '/subscription' },
  { label: 'Settings', path: '/settings' }
]

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true')

  // Listen for dark mode changes
  useEffect(() => {
    const handleStorageChange = () => {
      setDarkMode(localStorage.getItem('darkMode') === 'true')
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const sidebarStyles = darkMode ? {
    background: '#1E1E1E',
    border: '#333333',
    text: '#FFFFFF',
    textMuted: '#888888',
    activeBackground: '#2A2A2A',
    activeBorder: colors.primary
  } : {
    background: colors.white,
    border: colors.border,
    text: '#555',
    textMuted: '#888888',
    activeBackground: '#E8F5E9',
    activeBorder: colors.primary
  }

  return (
    <>
      {/* Overlay Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 998
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          position: 'fixed',
          left: 0,
          top: 60,
          width: '250px',
          height: 'calc(100vh - 60px)',
          background: colors.white,
          borderRight: `1px solid ${colors.border}`,
          overflow: 'auto',
          zIndex: 999,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
          boxShadow: isOpen ? '2px 0 8px rgba(0,0,0,0.2)' : 'none'
        }}
      >
        <nav style={{ padding: spacing.xl }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: spacing.lg,
                  padding: `${spacing.md} ${spacing.lg}`,
                  marginBottom: spacing.lg,
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: isActive ? colors.primary : '#555',
                  background: isActive ? '#E8F5E9' : 'transparent',
                  borderLeft: isActive ? `4px solid ${colors.primary}` : '4px solid transparent',
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                <span style={{ flex: 1 }}>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
