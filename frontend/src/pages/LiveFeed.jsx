/**
 * Live Feed - Enhanced Camera view with design system
 */
import { useState, useEffect, useRef } from 'react'
import { getAnimals } from '../api'
import { colors, spacing } from '../styles/theme'
import { Button, StatusBadge, TemperatureGauge } from '../components/ComponentLibrary'

export default function LiveFeed() {
  const [animals, setAnimals] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cameraError, setCameraError] = useState(null)
  const [isRecording, setIsRecording] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  // Initialize camera
  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          streamRef.current = stream
        }
        setCameraError(null)
      } catch (error) {
        console.error('Camera error:', error)
        setCameraError(error.message || 'Camera not available. Make sure you granted camera permissions.')
      }
    }

    initCamera()

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  useEffect(() => {
    getAnimals()
      .then(setAnimals)
      .catch(() => setAnimals([]))
      .finally(() => setLoading(false))
  }, [])

  // Set first animal when loaded
  useEffect(() => {
    if (animals.length > 0 && !selected) setSelected(animals[0])
  }, [animals])

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (animals.length === 0) return
    const t = setInterval(() => {
      setSelected((prev) => {
        const idx = prev ? animals.findIndex(a => a._id === prev._id) + 1 : 0
        return animals[idx % animals.length]
      })
    }, 5000)
    return () => clearInterval(t)
  }, [animals])

  const handleSnapshot = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas')
      canvas.width = videoRef.current.videoWidth
      canvas.height = videoRef.current.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(videoRef.current, 0, 0)
      const link = document.createElement('a')
      link.href = canvas.toDataURL()
      link.download = `snapshot-${new Date().toISOString()}.png`
      link.click()
    }
  }

  const handleFullscreen = () => {
    if (videoRef.current && videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen()
      setIsFullscreen(true)
    }
  }

  if (loading) {
    return (
      <div style={{ paddingTop: spacing.xxl }}>
        <div className="container">
          <p style={{ textAlign: 'center', color: colors.gray }}>Loading camera...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: spacing.xxl, paddingBottom: spacing.xxl }}>
      <div className="container">
        <div style={{ marginBottom: spacing.lg }}>
          <h1 style={{ color: colors.dark, marginBottom: spacing.sm }}>Live Feed</h1>
          <p style={{ color: colors.gray, fontSize: '13px' }}>
            Monitor your farm with real-time camera feed
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: spacing.xl }}>
          {/* Main Camera Feed */}
          <div className="card">
            <div style={{ marginBottom: spacing.lg, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ marginBottom: spacing.sm }}>Camera Feed</h3>
                <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: spacing.sm,
                    fontSize: '12px',
                    color: colors.danger,
                    fontWeight: 600
                  }}>
                    LIVE
                  </span>
                  {isRecording && (
                    <span style={{
                      fontSize: '11px',
                      background: colors.danger,
                      color: colors.white,
                      padding: `${spacing.sm} ${spacing.md}`,
                      borderRadius: '4px',
                      fontWeight: 600
                    }}>
                      Recording
                    </span>
                  )}
                  <span style={{ fontSize: '12px', color: colors.gray }}>
                    {selected && `Monitoring: ${selected.tag_id}`}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: spacing.md }}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsRecording(!isRecording)}
                >
                  {isRecording ? 'Stop' : 'Record'}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleSnapshot}
                >
                  Snapshot
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleFullscreen}
                >
                  Fullscreen
                </Button>
              </div>
            </div>

            {cameraError ? (
              <div style={{
                background: '#ffebee',
                height: 450,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.danger,
                padding: spacing.xl,
                textAlign: 'center'
              }}>
                <div>
                  <p style={{ fontWeight: 'bold', marginBottom: spacing.md, fontSize: '18px' }}>
                    Camera Access Required
                  </p>
                  <p style={{ fontSize: '13px', marginBottom: spacing.md }}>
                    {cameraError}
                  </p>
                  <p style={{ fontSize: '12px', color: colors.gray }}>
                    Please check your browser permissions or connect a camera.
                  </p>
                </div>
              </div>
            ) : (
              <div style={{ position: 'relative' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  style={{
                    width: '100%',
                    height: 450,
                    borderRadius: 8,
                    background: '#000',
                    objectFit: 'cover'
                  }}
                />
                {selected && (
                  <div style={{
                    position: 'absolute',
                    bottom: spacing.lg,
                    left: spacing.lg,
                    right: spacing.lg,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: spacing.md
                  }}>
                    <span style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      padding: `${spacing.sm} ${spacing.md}`,
                      borderRadius: 6,
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: colors.dark
                    }}>
                      {selected.tag_id}
                    </span>
                    <span style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      padding: `${spacing.sm} ${spacing.md}`,
                      borderRadius: 6,
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: colors.dark
                    }}>
                      {selected.temperature || 40}°C
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Timeline/Controls */}
            <div style={{ marginTop: spacing.lg, paddingTop: spacing.lg, borderTop: `1px solid ${colors.border}` }}>
              <p style={{ fontSize: '12px', color: colors.gray, marginBottom: spacing.md }}>
                Auto-rotating every 5 seconds
              </p>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                style={{
                  width: '100%',
                  cursor: 'pointer'
                }}
              />
            </div>
          </div>

          {/* Right Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            {/* Current Animal Info */}
            <div className="card">
              <h3 style={{ marginBottom: spacing.lg }}>Current View</h3>
              {selected ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
                  <div>
                    <p style={{ fontSize: '12px', color: colors.gray, marginBottom: spacing.sm }}>
                      Tag ID
                    </p>
                    <p style={{ fontSize: '16px', fontWeight: 'bold', color: colors.primary }}>
                      {selected.tag_id}
                    </p>
                  </div>

                  <div>
                    <p style={{ fontSize: '12px', color: colors.gray, marginBottom: spacing.sm }}>
                      Species
                    </p>
                    <p style={{ fontSize: '14px', fontWeight: 500 }}>
                      {selected.species}
                    </p>
                  </div>

                  <div>
                    <p style={{ fontSize: '12px', color: colors.gray, marginBottom: spacing.sm }}>
                      Health Status
                    </p>
                    <StatusBadge
                      status={selected.health_status === 'Healthy' ? 'healthy' : selected.health_status === 'Sick' ? 'critical' : 'neutral'}
                      label={selected.health_status}
                    />
                  </div>

                  <div>
                    <p style={{ fontSize: '12px', color: colors.gray, marginBottom: spacing.md }}>
                      Temperature
                    </p>
                    <TemperatureGauge value={selected.temperature || 40} />
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    onClick={() => window.location.href = `/farm#${selected._id}`}
                  >
                    View Profile
                  </Button>
                </div>
              ) : (
                <p style={{ color: colors.gray, textAlign: 'center', fontSize: '13px' }}>
                  No animal selected
                </p>
              )}
            </div>

            {/* Animal List */}
            {animals.length > 0 && (
              <div className="card">
                <h3 style={{ marginBottom: spacing.lg }}>Animals</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md, maxHeight: '300px', overflowY: 'auto' }}>
                  {animals.slice(0, 5).map((animal) => (
                    <div
                      key={animal._id}
                      onClick={() => setSelected(animal)}
                      style={{
                        padding: spacing.md,
                        background: selected?._id === animal._id ? '#E8F5E9' : colors.light,
                        borderRadius: 6,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        borderLeft: selected?._id === animal._id ? `3px solid ${colors.primary}` : '3px solid transparent'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <p style={{ fontWeight: 600, fontSize: '13px' }}>
                          {animal.tag_id}
                        </p>
                        <StatusBadge
                          status={animal.health_status === 'Healthy' ? 'healthy' : 'warning'}
                          label={animal.health_status}
                        />
                      </div>
                      <p style={{ fontSize: '11px', color: colors.gray, marginTop: spacing.sm }}>
                        {animal.species}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
