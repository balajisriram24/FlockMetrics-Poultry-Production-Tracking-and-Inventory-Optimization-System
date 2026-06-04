/**
 * Medicine Suggestions by Symptom - Track and manage medicine recommendations
 */
import { useState, useEffect } from 'react'
import { colors, spacing } from '../styles/theme'

const KEY = 'medicine_suggestions'

export default function Medicine() {
  const [suggestions, setSuggestions] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    symptom: '',
    medicine: '',
    dosage: '',
    notes: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem(KEY)
    if (saved) setSuggestions(JSON.parse(saved))
  }, [])

  const save = (data) => {
    setSuggestions(data)
    localStorage.setItem(KEY, JSON.stringify(data))
  }

  const handleAddSubmit = (e) => {
    e.preventDefault()
    if (!form.symptom || !form.medicine) return alert('Please fill in required fields')

    let updated
    if (editingId !== null) {
      updated = suggestions.map(s =>
        s.id === editingId
          ? { ...s, ...form, dateModified: new Date().toISOString().split('T')[0] }
          : s
      )
      setEditingId(null)
    } else {
      const newSuggestion = {
        id: Date.now(),
        ...form,
        dateAdded: new Date().toISOString().split('T')[0]
      }
      updated = [newSuggestion, ...suggestions]
    }

    save(updated)
    setForm({ symptom: '', medicine: '', dosage: '', notes: '' })
    setShowForm(false)
  }

  const handleEdit = (suggestion) => {
    setForm({
      symptom: suggestion.symptom,
      medicine: suggestion.medicine,
      dosage: suggestion.dosage,
      notes: suggestion.notes
    })
    setEditingId(suggestion.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this suggestion?')) {
      save(suggestions.filter(s => s.id !== id))
    }
  }

  const handleCancel = () => {
    setForm({ symptom: '', medicine: '', dosage: '', notes: '' })
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: spacing.xl }}>
      {/* Header */}
      <div style={{ marginBottom: spacing.xxl }}>
        <h1 style={{ fontSize: '28px', color: colors.dark, marginBottom: spacing.md }}>
          Medicine Suggestions by Symptom
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Track and manage medicine recommendations for different poultry symptoms
        </p>
      </div>

      {/* Add Suggestion Form */}
      {showForm && (
        <div style={{
          background: colors.white,
          borderRadius: '12px',
          border: `1px solid ${colors.border}`,
          padding: spacing.xl,
          marginBottom: spacing.xxl,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ fontSize: '20px', color: colors.dark, marginBottom: spacing.lg }}>
            {editingId ? 'Edit Suggestion' : 'Add Medicine Suggestion'}
          </h2>
          <form onSubmit={handleAddSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.lg }}>
            <div>
              <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>
                Symptom *
              </label>
              <input
                type="text"
                value={form.symptom}
                onChange={(e) => setForm({ ...form, symptom: e.target.value })}
                placeholder="e.g., Respiratory Disease"
                required
                style={{
                  width: '100%',
                  padding: spacing.md,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>
                Recommended Medicine *
              </label>
              <input
                type="text"
                value={form.medicine}
                onChange={(e) => setForm({ ...form, medicine: e.target.value })}
                placeholder="e.g., Amoxicillin"
                required
                style={{
                  width: '100%',
                  padding: spacing.md,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>
                Dosage
              </label>
              <input
                type="text"
                value={form.dosage}
                onChange={(e) => setForm({ ...form, dosage: e.target.value })}
                placeholder="e.g., 500mg per liter"
                style={{
                  width: '100%',
                  padding: spacing.md,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>
                Notes
              </label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="e.g., For 5 days treatment"
                style={{
                  width: '100%',
                  padding: spacing.md,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: spacing.md }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: `${spacing.md} ${spacing.lg}`,
                  background: colors.primary,
                  color: colors.white,
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#1b5e20'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(46, 125, 50, 0.25)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = colors.primary
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {editingId ? 'Update Suggestion' : 'Add Suggestion'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  flex: 1,
                  padding: `${spacing.md} ${spacing.lg}`,
                  background: colors.light,
                  color: colors.dark,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f0f0f0'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = colors.light
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Button */}
      {!showForm && (
        <div style={{ marginBottom: spacing.xl }}>
          <button
            onClick={() => setShowForm(true)}
            style={{
              padding: `${spacing.md} ${spacing.xl}`,
              background: colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#1b5e20'
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(46, 125, 50, 0.25)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = colors.primary
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Add Suggestion
          </button>
        </div>
      )}

      {/* Suggestions Table */}
      <div style={{
        background: colors.white,
        borderRadius: '12px',
        border: `1px solid ${colors.border}`,
        padding: spacing.xl,
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        overflowX: 'auto'
      }}>
        <h2 style={{ fontSize: '18px', color: colors.dark, marginBottom: spacing.lg }}>
          Medicine Suggestions by Symptom
        </h2>

        {suggestions.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: spacing.xxl,
            color: '#999'
          }}>
            <p style={{ fontSize: '16px', marginBottom: spacing.md }}>
              No medicine suggestions yet.
            </p>
            <p style={{ fontSize: '14px', color: '#ccc' }}>
              Click "Add Suggestion" to get started.
            </p>
          </div>
        ) : (
          <table style={{
            width: '100%',
            borderCollapse: 'collapse'
          }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${colors.border}` }}>
                <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Symptom</th>
                <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Recommended Medicine</th>
                <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Dosage</th>
                <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Notes</th>
                <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Date Added</th>
                <th style={{ padding: spacing.md, textAlign: 'center', fontWeight: 600, color: colors.dark }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suggestions.map((suggestion) => (
                <tr key={suggestion.id} style={{ borderBottom: `1px solid ${colors.border}` }}>
                  <td style={{ padding: spacing.md, color: colors.dark, fontWeight: 500 }}>
                    {suggestion.symptom}
                  </td>
                  <td style={{ padding: spacing.md, color: colors.dark }}>
                    {suggestion.medicine}
                  </td>
                  <td style={{ padding: spacing.md, color: '#666', fontSize: '13px' }}>
                    {suggestion.dosage || '-'}
                  </td>
                  <td style={{ padding: spacing.md, color: '#666', fontSize: '13px', maxWidth: '200px' }}>
                    {suggestion.notes || '-'}
                  </td>
                  <td style={{ padding: spacing.md, color: '#999', fontSize: '13px' }}>
                    {suggestion.dateAdded}
                  </td>
                  <td style={{ padding: spacing.md, textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: spacing.md, justifyContent: 'center' }}>
                      <button
                        onClick={() => handleEdit(suggestion)}
                        style={{
                          padding: `${spacing.sm} ${spacing.md}`,
                          background: colors.accent,
                          color: colors.white,
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.opacity = '0.8'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.opacity = '1'
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(suggestion.id)}
                        style={{
                          padding: `${spacing.sm} ${spacing.md}`,
                          background: colors.danger,
                          color: colors.white,
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.opacity = '0.8'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.opacity = '1'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
