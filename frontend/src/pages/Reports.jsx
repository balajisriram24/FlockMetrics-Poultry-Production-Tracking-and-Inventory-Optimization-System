/**
 * Reports - Aggregated farm data with professional layout
 */
import { useState, useEffect } from 'react'
import { getReports } from '../api'
import { colors, spacing } from '../styles/theme'

export default function Reports() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getReports()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: spacing.xl, textAlign: 'center' }}>
        <p style={{ fontSize: '16px', color: '#999' }}>Loading reports...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: spacing.xl }}>
        <div style={{
          padding: spacing.xl,
          background: '#FFF3E0',
          border: `1px solid ${colors.warning}`,
          borderRadius: '12px',
          color: '#E65100'
        }}>
          {error}
        </div>
      </div>
    )
  }

  if (!data) return null

  const KPICard = ({ title, value, unit = '', trend = null }) => (
    <div style={{
      background: colors.white,
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      padding: spacing.xl,
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>
        {title.toUpperCase()}
      </p>
      <p style={{ fontSize: '28px', fontWeight: 700, color: colors.primary, marginBottom: spacing.md }}>
        {value}{unit}
      </p>
      {trend && (
        <p style={{ fontSize: '12px', color: trend > 0 ? colors.success : colors.danger }}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last report
        </p>
      )}
    </div>
  )

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: spacing.xl }}>
      {/* Header */}
      <div style={{ marginBottom: spacing.xxl }}>
        <h1 style={{ fontSize: '28px', color: colors.dark, marginBottom: spacing.md }}>
          Farm Reports & Analytics
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>Comprehensive overview of your farm operations</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: spacing.xl, marginBottom: spacing.xxl }}>
        <KPICard title="Total Animals" value={data.total_animals} />
        <KPICard title="Sales Records" value={data.total_sales_count} />
        <KPICard title="Sales Total" value={`₹${(data.sales_total_amount || 0).toFixed(0)}`} />
      </div>

      {/* Data Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.xl, marginBottom: spacing.xxl }}>
        {/* Species Breakdown */}
        <div style={{
          background: colors.white,
          borderRadius: '12px',
          border: `1px solid ${colors.border}`,
          padding: spacing.xl,
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ fontSize: '18px', color: colors.dark, marginBottom: spacing.lg }}>Species Breakdown</h2>
          {data.species_breakdown?.length ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${colors.border}` }}>
                    <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Species</th>
                    <th style={{ padding: spacing.md, textAlign: 'right', fontWeight: 600, color: colors.dark }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {data.species_breakdown.map((s) => (
                    <tr key={s._id} style={{ borderBottom: `1px solid ${colors.border}` }}>
                      <td style={{ padding: spacing.md, color: colors.dark }}>{s._id}</td>
                      <td style={{ padding: spacing.md, textAlign: 'right', color: colors.primary, fontWeight: 600 }}>{s.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: '#999', textAlign: 'center', padding: spacing.xl }}>No species data available</p>
          )}
        </div>

        {/* Health Status Breakdown */}
        <div style={{
          background: colors.white,
          borderRadius: '12px',
          border: `1px solid ${colors.border}`,
          padding: spacing.xl,
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ fontSize: '18px', color: colors.dark, marginBottom: spacing.lg }}>Health Status</h2>
          {data.health_breakdown?.length ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${colors.border}` }}>
                    <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Status</th>
                    <th style={{ padding: spacing.md, textAlign: 'right', fontWeight: 600, color: colors.dark }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {data.health_breakdown.map((h) => {
                    let statusColor = colors.border
                    if (h._id.toLowerCase().includes('healthy') || h._id.toLowerCase().includes('good')) {
                      statusColor = colors.success
                    } else if (h._id.toLowerCase().includes('warning') || h._id.toLowerCase().includes('sick')) {
                      statusColor = colors.warning
                    } else if (h._id.toLowerCase().includes('critical') || h._id.toLowerCase().includes('danger')) {
                      statusColor = colors.danger
                    }
                    return (
                      <tr key={h._id} style={{ borderBottom: `1px solid ${colors.border}` }}>
                        <td style={{ padding: spacing.md }}>
                          <span style={{
                            display: 'inline-block',
                            padding: `${spacing.sm} ${spacing.md}`,
                            background: statusColor,
                            color: colors.white,
                            borderRadius: '6px',
                            fontSize: '12px',
                            fontWeight: 600
                          }}>
                            {h._id}
                          </span>
                        </td>
                        <td style={{ padding: spacing.md, textAlign: 'right', fontWeight: 600, color: statusColor }}>{h.count}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: '#999', textAlign: 'center', padding: spacing.xl }}>No health data available</p>
          )}
        </div>
      </div>

      {/* Summary Section */}
      <div style={{
        background: 'linear-gradient(135deg, #2E7D32 0%, #1b5e20 100%)',
        borderRadius: '12px',
        padding: spacing.xl,
        color: colors.white
      }}>
        <h2 style={{ fontSize: '20px', marginBottom: spacing.lg }}>Summary</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: spacing.lg }}>
          <div>
            <p style={{ fontSize: '12px', opacity: 0.9, marginBottom: spacing.sm }}>Total Inventory</p>
            <p style={{ fontSize: '24px', fontWeight: 700 }}>{data.total_animals}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', opacity: 0.9, marginBottom: spacing.sm }}>Total Transactions</p>
            <p style={{ fontSize: '24px', fontWeight: 700 }}>{data.total_sales_count}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', opacity: 0.9, marginBottom: spacing.sm }}>Revenue Generated</p>
            <p style={{ fontSize: '24px', fontWeight: 700 }}>₹{(data.sales_total_amount || 0).toFixed(0)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
