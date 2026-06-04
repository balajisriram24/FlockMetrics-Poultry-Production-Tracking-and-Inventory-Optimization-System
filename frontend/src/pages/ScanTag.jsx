/**
 * Scan Tag - Input tag ID and fetch animal from backend
 */
import { useState } from 'react'
import { getAnimalByTag } from '../api'
import { colors, spacing } from '../styles/theme'

export default function ScanTag() {
  const [tagId, setTagId] = useState('')
  const [animal, setAnimal] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    setError('')
    setAnimal(null)
    if (!tagId.trim()) return
    setLoading(true)
    try {
      const data = await getAnimalByTag(tagId.trim())
      setAnimal(data)
    } catch (err) {
      setError(err.message || 'Animal not found')
    } finally {
      setLoading(false)
    }
  }

  const getHealthColor = (status) => {
    if (!status) return colors.border
    const s = status.toLowerCase()
    if (s.includes('healthy') || s.includes('good')) return colors.success
    if (s.includes('warning') || s.includes('sick')) return colors.warning
    if (s.includes('critical') || s.includes('danger')) return colors.danger
    return colors.border
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: spacing.xl }}>
      {/* Header */}
      <div style={{ marginBottom: spacing.xxl }}>
        <h1 style={{ fontSize: '28px', color: colors.dark, marginBottom: spacing.md }}>
          Scan Animal Tag
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>Enter a tag ID to view detailed animal information</p>
      </div>

      {/* Search Card */}
      <div style={{
        background: colors.white,
        borderRadius: '12px',
        border: `1px solid ${colors.border}`,
        padding: spacing.xl,
        marginBottom: spacing.xxl,
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: spacing.lg }}>
          <input
            type="text"
            value={tagId}
            onChange={(e) => setTagId(e.target.value.toUpperCase())}
            placeholder="e.g. CHICK-001"
            style={{
              flex: 1,
              padding: spacing.md,
              border: `1px solid ${colors.border}`,
              borderRadius: '6px',
              fontSize: '14px',
              fontFamily: 'inherit'
            }}
          />
          <button
            type="submit"
            disabled={loading || !tagId.trim()}
            style={{
              padding: `${spacing.md} ${spacing.xl}`,
              background: loading || !tagId.trim() ? '#CCC' : colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: loading || !tagId.trim() ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (!loading && tagId.trim()) {
                e.currentTarget.style.background = '#1b5e20'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(46, 125, 50, 0.25)'
              }
            }}
            onMouseLeave={(e) => {
              if (!loading && tagId.trim()) {
                e.currentTarget.style.background = colors.primary
                e.currentTarget.style.boxShadow = 'none'
              }
            }}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && (
          <div style={{
            marginTop: spacing.lg,
            padding: spacing.lg,
            background: '#FFF3E0',
            border: `1px solid ${colors.warning}`,
            borderRadius: '6px',
            color: '#E65100',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}
      </div>

      {/* Animal Details Card */}
      {animal && (
        <div style={{
          background: colors.white,
          borderRadius: '12px',
          border: `1px solid ${colors.border}`,
          padding: spacing.xl,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl }}>
            <h2 style={{ fontSize: '20px', color: colors.dark }}>Animal Details</h2>
            <span style={{
              background: getHealthColor(animal.health_status),
              color: colors.white,
              padding: `${spacing.sm} ${spacing.lg}`,
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 600
            }}>
              {animal.health_status || 'Unknown'}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: spacing.xl }}>
            {/* Left Column */}
            <div>
              <div style={{ marginBottom: spacing.lg }}>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>TAG ID</p>
                <p style={{ color: colors.dark, fontSize: '18px', fontWeight: 600 }}>
                  {animal.tag_id}
                </p>
              </div>
              <div style={{ marginBottom: spacing.lg }}>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>SPECIES</p>
                <p style={{ color: colors.dark, fontSize: '16px' }}>
                  {animal.species}
                </p>
              </div>
              <div style={{ marginBottom: spacing.lg }}>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>BREED</p>
                <p style={{ color: colors.dark, fontSize: '16px' }}>
                  {animal.breed}
                </p>
              </div>
              <div>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>AGE (months)</p>
                <p style={{ color: colors.dark, fontSize: '16px' }}>
                  {animal.age_months}
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div style={{ marginBottom: spacing.lg }}>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>WEIGHT (kg)</p>
                <p style={{ color: colors.dark, fontSize: '18px', fontWeight: 600 }}>
                  {animal.weight_kg} kg
                </p>
              </div>
              <div style={{ marginBottom: spacing.lg }}>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>TEMPERATURE (°C)</p>
                <p style={{
                  color: animal.temperature > 40 || animal.temperature < 37 ? colors.warning : colors.success,
                  fontSize: '18px',
                  fontWeight: 600
                }}>
                  {animal.temperature}°C
                </p>
              </div>
              <div>
                <p style={{ color: '#999', fontSize: '12px', fontWeight: 600, marginBottom: spacing.sm }}>NOTES</p>
                <p style={{ color: colors.dark, fontSize: '14px' }}>
                  {animal.notes || '—None—'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!animal && !loading && !error && (
        <div style={{
          textAlign: 'center',
          padding: spacing.xxl,
          color: '#999'
        }}>
          <p style={{ fontSize: '48px', marginBottom: spacing.md }}>Search</p>
          <p style={{ fontSize: '14px' }}>Enter a tag ID above to view animal details</p>
        </div>
      )}
    </div>
  )
}
