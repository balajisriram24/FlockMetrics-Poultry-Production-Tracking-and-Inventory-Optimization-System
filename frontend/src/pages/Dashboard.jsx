/**
 * Dashboard - KPI cards, stats & quick access with new design system
 */
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDashboard, getReports, getAnimals, getSales } from '../api'
import { colors, spacing, shadows } from '../styles/theme'
import { KPICard, StatusBadge, AlertCard } from '../components/ComponentLibrary'

export default function Dashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [animalCounts, setAnimalCounts] = useState([])
  const [animals, setAnimals] = useState([])
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      getDashboard(),
      getReports().catch(() => null),
      getAnimals().catch(() => []),
      getSales().catch(() => [])
    ])
      .then(([dash, reports, animalsData, salesData]) => {
        setData(dash)
        setAnimals(animalsData || [])
        setSales(salesData || [])
        if (reports?.species_breakdown?.length) {
          setAnimalCounts(reports.species_breakdown)
        } else if (dash?.total_animals) {
          setAnimalCounts([{ _id: 'Total', count: dash.total_animals }])
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div style={{ paddingTop: spacing.xxl }}>
        <div className="container">
          <p style={{ textAlign: 'center', color: colors.gray }}>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ paddingTop: spacing.xxl }}>
        <div className="container">
          <AlertCard type="error" title="Error" message={error} />
        </div>
      </div>
    )
  }

  if (!data) return null

  const healthyCount = animals.filter(a => a.health_status?.toLowerCase() === 'healthy').length
  const sickCount = animals.filter(a => 
    a.health_status?.toLowerCase() === 'sick' || a.health_status?.toLowerCase() === 'unhealthy'
  ).length

  const menuItems = [
    { label: 'Live Feed', path: '/live-feed', stat: animals.length, unit: 'Active' },
    { label: 'Animals', path: '/farm', stat: data.total_animals, unit: 'Total' },
    { label: 'Healthy', path: '/farm', stat: healthyCount, unit: 'Birds' },
    { label: 'Alerts', path: '/farm', stat: sickCount, unit: 'Sick' },
    { label: 'Temperature', path: '/daily-temperature', stat: data.average_temperature, unit: '°C' },
    { label: 'Sales', path: '/sales', stat: sales.length, unit: 'Transactions' },
    { label: 'Water Usage', path: '/water', stat: animals.length, unit: 'Monitored' },
    { label: 'Vaccination', path: '/vaccination', stat: healthyCount, unit: 'Healthy' }
  ]

  return (
    <div style={{ paddingTop: spacing.xxl, paddingBottom: spacing.xxl }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: spacing.xxl }}>
          <h1 style={{ color: colors.dark, marginBottom: spacing.sm }}>Dashboard</h1>
          <p style={{ color: colors.gray, fontSize: '14px' }}>
            Welcome back! Here's your farm overview.
          </p>
        </div>

        {/* Alerts */}
        {sickCount > 0 && (
          <AlertCard
            type="warning"
            title="Health Alert"
            message={`${sickCount} animal(s) need attention`}
            action={{ label: 'View Animals', onClick: () => navigate('/farm') }}
          />
        )}

        {/* KPI Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: spacing.xl,
          marginBottom: spacing.xxl
        }}>
          <KPICard
            label="Total Animals"
            value={data.total_animals}
            trend="up"
            trendValue="+5% this week"
            onClick={() => navigate('/farm')}
          />
          <KPICard
            label="Healthy Birds"
            value={healthyCount}
            trend="up"
            trendValue={`${((healthyCount / data.total_animals) * 100).toFixed(1)}% healthy`}
            onClick={() => navigate('/farm')}
          />
          <KPICard
            label="Avg Temperature"
            value={`${data.average_temperature}°C`}
            trend={data.average_temperature > 25 ? 'down' : 'up'}
            trendValue={data.average_temperature > 25 ? 'Above optimal' : 'Optimal range'}
            onClick={() => navigate('/daily-temperature')}
          />
          <KPICard
            label="Sales This Month"
            value={`$${data.sales_total?.toFixed(2) || '0.00'}`}
            trend="up"
            trendValue="+12% growth"
            onClick={() => navigate('/sales')}
          />
        </div>

        {/* Quick Access Menu */}
        <div style={{ marginBottom: spacing.xxl }}>
          <div style={{ marginBottom: spacing.lg }}>
            <h2 style={{ color: colors.dark, fontSize: '20px', fontWeight: 600 }}>Quick Access</h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
            gap: spacing.lg
          }}>
            {menuItems.map((item) => (
              <div
                key={item.label}
                onClick={() => navigate(item.path)}
                className="card"
                style={{
                  textAlign: 'center',
                  padding: spacing.xl,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <p style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: colors.primary,
                  marginBottom: spacing.sm
                }}>
                  {item.stat}
                </p>
                <p style={{
                  color: colors.gray,
                  fontSize: '11px',
                  marginBottom: spacing.sm,
                  fontWeight: 500
                }}>
                  {item.unit}
                </p>
                <p style={{
                  color: colors.dark,
                  fontSize: '13px',
                  fontWeight: 600
                }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Animals by Species */}
        {animalCounts.length > 0 && (
          <div className="card">
            <h3 style={{ marginBottom: spacing.lg, color: colors.dark }}>
              Animals by Species
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: spacing.lg
            }}>
              {animalCounts.map((spec) => (
                <div
                  key={spec._id}
                  style={{
                    padding: spacing.lg,
                    background: colors.light,
                    borderRadius: 8,
                    borderLeft: `4px solid ${colors.primary}`
                  }}
                >
                  <p style={{ color: colors.gray, fontSize: '12px', marginBottom: spacing.sm }}>
                    Species
                  </p>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: spacing.md }}>
                    {spec._id}
                  </p>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: colors.primary }}>
                    {spec.count}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
