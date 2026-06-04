/**
 * Reusable Component Library
 */
import { colors, spacing, shadows } from '../styles/theme'

export function KPICard({ label, value, trend, trendValue, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: colors.white,
        border: `1px solid ${colors.border}`,
        borderRadius: '12px',
        padding: spacing.xl,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        boxShadow: shadows.sm,
        ':hover': onClick ? { boxShadow: shadows.md, transform: 'translateY(-2px)' } : {}
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.boxShadow = shadows.md
          e.currentTarget.style.transform = 'translateY(-2px)'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = shadows.sm
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div>
        <p style={{ color: colors.gray, fontSize: '13px', marginBottom: spacing.md }}>
          {label}
        </p>
        <p style={{ fontSize: '32px', fontWeight: 'bold', color: colors.dark, marginBottom: spacing.sm }}>
          {value}
        </p>
        {trend && (
          <p style={{
            fontSize: '12px',
            color: trend === 'up' ? colors.success : colors.danger,
            fontWeight: 500
          }}>
            {trend === 'up' ? 'Up' : 'Down'} {trendValue}
          </p>
        )}
      </div>
    </div>
  )
}

export function StatusBadge({ status, label }) {
  const statusColors = {
    healthy: { bg: '#E8F5E9', color: colors.success },
    warning: { bg: '#FFF3E0', color: colors.warning },
    critical: { bg: '#FFEBEE', color: colors.danger },
    neutral: { bg: '#E3F2FD', color: colors.accent }
  }

  const config = statusColors[status] || statusColors.neutral

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: spacing.sm,
      padding: `${spacing.sm} ${spacing.md}`,
      background: config.bg,
      color: config.color,
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 600
    }}>
      {label}
    </span>
  )
}

export function TemperatureGauge({ value, min = 15, max = 35 }) {
  const percentage = ((value - min) / (max - min)) * 100
  let gaugeColor = colors.success

  if (value < 18 || value > 28) gaugeColor = colors.warning
  if (value < 15 || value > 30) gaugeColor = colors.danger

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        position: 'relative',
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        background: colors.light,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `3px solid ${gaugeColor}`
      }}>
        <div style={{
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: colors.dark }}>
            {value}°
          </p>
          <p style={{ fontSize: '11px', color: colors.gray }}>
            C
          </p>
        </div>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: `conic-gradient(${gaugeColor} 0deg ${(percentage / 100) * 360}deg, ${colors.light} ${(percentage / 100) * 360}deg)`,
          opacity: 0.2,
          zIndex: 1
        }} />
      </div>
      <p style={{ fontSize: '12px', color: colors.gray, marginTop: spacing.md }}>
        {value < 20 ? 'Cold' : value < 25 ? 'Optimal' : 'Hot'}
      </p>
    </div>
  )
}

export function AlertCard({ type, title, message, action }) {
  const typeConfig = {
    info: { bg: '#E3F2FD', color: colors.info },
    warning: { bg: '#FFF3E0', color: colors.warning },
    error: { bg: '#FFEBEE', color: colors.danger },
    success: { bg: '#E8F5E9', color: colors.success }
  }

  const config = typeConfig[type] || typeConfig.info

  return (
    <div style={{
      background: config.bg,
      borderLeft: `4px solid ${config.color}`,
      padding: spacing.lg,
      borderRadius: '6px',
      marginBottom: spacing.lg,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <p style={{ color: config.color, fontWeight: 600, fontSize: '14px', marginBottom: spacing.sm }}>
          {title}
        </p>
        <p style={{ color: colors.gray, fontSize: '13px' }}>
          {message}
        </p>
      </div>
      {action && (
        <button
          onClick={action.onClick}
          style={{
            background: config.color,
            color: colors.white,
            border: 'none',
            padding: `${spacing.sm} ${spacing.md}`,
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            marginLeft: spacing.lg
          }}
        >
          {action.label}
        </button>
      )}
    </div>
  )
}

export function DataTable({ columns, data, actions }) {
  return (
    <div style={{
      overflowX: 'auto',
      borderRadius: '8px',
      border: `1px solid ${colors.border}`
    }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse'
      }}>
        <thead>
          <tr style={{ background: colors.light, borderBottom: `1px solid ${colors.border}` }}>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: spacing.lg,
                  textAlign: 'left',
                  fontWeight: 600,
                  color: colors.gray,
                  fontSize: '12px'
                }}
              >
                {col.label}
              </th>
            ))}
            {actions && <th style={{ padding: spacing.lg, fontSize: '12px' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              style={{
                borderBottom: `1px solid ${colors.border}`,
                ':hover': { background: colors.light }
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.light}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  style={{
                    padding: spacing.lg,
                    fontSize: '13px',
                    color: '#333'
                  }}
                >
                  {row[col.key]}
                </td>
              ))}
              {actions && (
                <td style={{ padding: spacing.lg }}>
                  <select
                    onChange={(e) => actions.onAction(e.target.value, row)}
                    style={{
                      padding: `${spacing.sm} ${spacing.md}`,
                      border: `1px solid ${colors.border}`,
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}
                  >
                    <option value="">Actions</option>
                    {actions.items.map((action) => (
                      <option key={action.value} value={action.value}>
                        {action.label}
                      </option>
                    ))}
                  </select>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  onClick, 
  disabled = false,
  fullWidth = false
}) {
  const variantStyles = {
    primary: { bg: colors.primary, color: colors.white },
    secondary: { bg: colors.light, color: colors.dark },
    danger: { bg: colors.danger, color: colors.white },
    success: { bg: colors.success, color: colors.white }
  }

  const sizeStyles = {
    sm: { padding: `${spacing.sm} ${spacing.md}`, fontSize: '12px' },
    md: { padding: `${spacing.md} ${spacing.lg}`, fontSize: '14px' },
    lg: { padding: `${spacing.lg} ${spacing.xl}`, fontSize: '16px' }
  }

  const style = variant && variantStyles[variant] || variantStyles.primary
  const sizeStyle = size && sizeStyles[size] || sizeStyles.md

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...sizeStyle,
        ...style,
        border: 'none',
        borderRadius: '6px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontWeight: 600,
        transition: 'all 0.2s ease',
        opacity: disabled ? 0.5 : 1,
        width: fullWidth ? '100%' : 'auto'
      }}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {children}
    </button>
  )
}
