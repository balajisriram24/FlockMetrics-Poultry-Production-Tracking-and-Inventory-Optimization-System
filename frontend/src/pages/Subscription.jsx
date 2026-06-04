import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { colors, spacing } from '../styles/theme'

const KEY = 'subscriptions'

export default function Subscription() {
  const [list, setList] = useState([])
  const [form, setForm] = useState({ name: '', email: '', plan: 'free', payment_method: 'gpay', mobile: '' })
  const [paymentDetails, setPaymentDetails] = useState({ cardNumber: '', expiry: '', cvv: '', bankName: '', accountNumber: '' })
  const [selectedPlan, setSelectedPlan] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const raw = localStorage.getItem(KEY)
    if (raw) setList(JSON.parse(raw))
  }, [])

  const save = (next) => { setList(next); localStorage.setItem(KEY, JSON.stringify(next)) }

  const handleAdd = (e) => {
    e.preventDefault()
    if (form.plan === 'premium') {
      if (!form.payment_method) return alert('Select payment method for premium')
      // Include mobile number in the payment payload for GPay
      if (form.payment_method === 'gpay') {
        if (!form.mobile) return alert('Mobile number is required for GPay payment');

        const pending = {
          ...form,
          amount: 2000,
          date: new Date().toISOString().split('T')[0],
          mobile: form.mobile, // Include mobile number
        }
        localStorage.setItem('pending_payment', JSON.stringify(pending))
        navigate('/payment')
        return
      }
      // Save pending payment and redirect to payment page
      const pending = { ...form, amount: 2000, date: new Date().toISOString().split('T')[0] }
      localStorage.setItem('pending_payment', JSON.stringify(pending))
      navigate('/payment')
      return
    }

    const entry = { ...form, date: new Date().toISOString().split('T')[0] }
    const next = [entry, ...list]
    save(next)
    setForm({ name: '', email: '', plan: 'free', payment_method: 'gpay', mobile: '' })
  }

  const handlePaymentDetailsChange = (field, value) => {
    setPaymentDetails({ ...paymentDetails, [field]: value })
  }

  const plans = [
    { name: 'Free Trial', value: 'free', price: '₹0', features: ['Basic monitoring', '7 day trial', 'Email support', '1 user'] },
    { name: 'Premium', value: 'premium', price: '₹2000/month', features: ['Advanced analytics', 'Priority support', '5 users', 'Unlimited records', 'API access'] }
  ]

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: spacing.xl }}>
      {/* Header */}
      <div style={{ marginBottom: spacing.xxl }}>
        <h1 style={{ fontSize: '28px', color: colors.dark, marginBottom: spacing.md }}>
          Subscription Plans
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>Choose the perfect plan for your farm management needs</p>
      </div>

      {/* Plan Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.xl, marginBottom: spacing.xxl }}>
        {plans.map((plan) => (
          <div
            key={plan.value}
            onClick={() => setSelectedPlan(plan.value)}
            style={{
              border: selectedPlan === plan.value ? `2px solid ${colors.primary}` : `1px solid ${colors.border}`,
              borderRadius: '12px',
              padding: spacing.xl,
              background: selectedPlan === plan.value ? colors.light : colors.white,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: selectedPlan === plan.value ? '0 4px 12px rgba(46, 125, 50, 0.15)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (selectedPlan !== plan.value) {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'
              }
            }}
            onMouseLeave={(e) => {
              if (selectedPlan !== plan.value) {
                e.currentTarget.style.boxShadow = 'none'
              }
            }}
          >
            <h3 style={{ color: colors.dark, marginBottom: spacing.md }}>{plan.name}</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary, marginBottom: spacing.lg }}>
              {plan.price}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: spacing.lg }}>
              {plan.features.map((feature, idx) => (
                <li key={idx} style={{ color: '#666', marginBottom: spacing.sm, fontSize: '14px', paddingLeft: spacing.lg, position: 'relative' }}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Subscription Form */}
      <div style={{ background: colors.white, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: spacing.xl, marginBottom: spacing.xxl }}>
        <h2 style={{ fontSize: '20px', color: colors.dark, marginBottom: spacing.xl }}>Get Started</h2>
        <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.lg }}>
          {/* Personal Info */}
          <div>
            <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              maxLength={25}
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
            <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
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
            <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Mobile Number</label>
            <input
              type="tel"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              pattern="[0-9]{10}"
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
            <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Select Plan</label>
            <select
              value={form.plan}
              onChange={(e) => {
                setForm({ ...form, plan: e.target.value })
                setSelectedPlan(e.target.value)
              }}
              style={{
                width: '100%',
                padding: spacing.md,
                border: `1px solid ${colors.border}`,
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'inherit'
              }}
            >
              <option value="free">Free Trial</option>
              <option value="premium">Premium Plan</option>
            </select>
          </div>

          {form.plan === 'premium' && (
            <>
              <div>
                <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Payment Method</label>
                <select
                  value={form.payment_method}
                  onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
                  style={{
                    width: '100%',
                    padding: spacing.md,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontFamily: 'inherit'
                  }}
                >
                  <option value="gpay">Google Pay</option>
                  <option value="phonepay">PhonePe</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="netbanking">Net Banking</option>
                </select>
              </div>

              {form.payment_method === 'card' && (
                <>
                  <div>
                    <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Card Number</label>
                    <input
                      type="text"
                      value={paymentDetails.cardNumber}
                      onChange={(e) => handlePaymentDetailsChange('cardNumber', e.target.value)}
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
                    <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Expiry (MM/YY)</label>
                    <input
                      type="text"
                      value={paymentDetails.expiry}
                      onChange={(e) => handlePaymentDetailsChange('expiry', e.target.value)}
                      placeholder="12/25"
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
                    <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>CVV</label>
                    <input
                      type="text"
                      value={paymentDetails.cvv}
                      onChange={(e) => handlePaymentDetailsChange('cvv', e.target.value)}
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
                </>
              )}

              {form.payment_method === 'netbanking' && (
                <>
                  <div>
                    <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Bank Name</label>
                    <input
                      type="text"
                      value={paymentDetails.bankName}
                      onChange={(e) => handlePaymentDetailsChange('bankName', e.target.value)}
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
                    <label style={{ display: 'block', marginBottom: spacing.sm, fontWeight: 600, fontSize: '14px', color: colors.dark }}>Account Number</label>
                    <input
                      type="text"
                      value={paymentDetails.accountNumber}
                      onChange={(e) => handlePaymentDetailsChange('accountNumber', e.target.value)}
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
                </>
              )}
            </>
          )}

          <button
            type="submit"
            style={{
              gridColumn: '1 / -1',
              padding: `${spacing.md} ${spacing.xl}`,
              background: colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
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
            Proceed to {form.plan === 'premium' ? 'Payment' : 'Registration'}
          </button>
        </form>
      </div>

      {/* Active Subscriptions */}
      {list.length > 0 && (
        <div style={{ background: colors.white, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: spacing.xl }}>
          <h2 style={{ fontSize: '20px', color: colors.dark, marginBottom: spacing.lg }}>Your Subscriptions</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${colors.border}` }}>
                  <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Date</th>
                  <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Name</th>
                  <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Plan</th>
                  <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Status</th>
                  <th style={{ padding: spacing.md, textAlign: 'left', fontWeight: 600, color: colors.dark }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {list.map((s, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${colors.border}` }}>
                    <td style={{ padding: spacing.md, color: '#666' }}>{s.date}</td>
                    <td style={{ padding: spacing.md, color: colors.dark, fontWeight: 500 }}>{s.name}</td>
                    <td style={{ padding: spacing.md, color: '#666' }}>{s.plan.charAt(0).toUpperCase() + s.plan.slice(1)}</td>
                    <td style={{ padding: spacing.md }}>
                      <span style={{
                        background: s.paid ? colors.success : '#FFF3E0',
                        color: s.paid ? '#2E7D32' : '#E65100',
                        padding: `${spacing.sm} ${spacing.md}`,
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: 600
                      }}>
                        {s.paid ? 'Paid' : 'Pending'}
                      </span>
                    </td>
                    <td style={{ padding: spacing.md }}>
                      {s.paid && s.receipt ? (
                        <button
                          onClick={() => navigate(`/receipt/${s.receipt.txId}`)}
                          style={{
                            background: colors.primary,
                            color: colors.white,
                            border: 'none',
                            padding: `${spacing.sm} ${spacing.lg}`,
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: 600
                          }}
                        >
                          Receipt
                        </button>
                      ) : s.plan === 'premium' && !s.paid ? (
                        <button
                          onClick={() => {
                            const p = { name: s.name, email: s.email, plan: s.plan, payment_method: s.payment_method || 'gpay', amount: 2000, date: s.date }
                            localStorage.setItem('pending_payment', JSON.stringify(p))
                            navigate('/payment')
                          }}
                          style={{
                            background: colors.warning,
                            color: colors.white,
                            border: 'none',
                            padding: `${spacing.sm} ${spacing.lg}`,
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: 600
                          }}
                        >
                          Pay Now
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
