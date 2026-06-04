/**
 * Smart Livestock Farm - Main App with Routing & New Design System
 * All pages accessible without login
 */
import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import EnhancedNavbar from './components/EnhancedNavbar'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import LiveFeed from './pages/LiveFeed'
import ScanTag from './pages/ScanTag'
import Farm from './pages/Farm'
import Sales from './pages/Sales'
import Profit from './pages/Profit'
import Reports from './pages/Reports'
import About from './pages/About'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import DailyTemperature from './pages/DailyTemperature'
import Feed from './pages/Feed'
import WaterUsage from './pages/WaterUsage'
import Vaccination from './pages/Vaccination'
import Production from './pages/Production'
import Medicine from './pages/Medicine'
import Subscription from './pages/Subscription'
import Payment from './pages/Payment'
import Receipt from './pages/Receipt'
import Chatbot from './components/Chatbot'

export default function App() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isAuthPage = ['/login', '/register'].includes(location.pathname)
  const showLayout = !isAuthPage

  // Initialize dark mode on app load
  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true'
    if (darkMode) {
      document.documentElement.style.colorScheme = 'dark'
      document.body.style.background = '#121212'
      document.body.style.color = '#FFFFFF'
    } else {
      document.documentElement.style.colorScheme = 'light'
      document.body.style.background = '#FFFFFF'
      document.body.style.color = '#000000'
    }
  }, [])

  return (
    <>
      <EnhancedNavbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      {showLayout && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      <main style={{ 
        paddingTop: 60,
        transition: 'margin-left 0.3s ease'
      }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/live-feed" element={<LiveFeed />} />
          <Route path="/scan-tag" element={<ScanTag />} />
          <Route path="/farm" element={<Farm />} />
          <Route path="/daily-temperature" element={<DailyTemperature />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/water" element={<WaterUsage />} />
          <Route path="/vaccination" element={<Vaccination />} />
          <Route path="/medicine" element={<Medicine />} />
          <Route path="/production" element={<Production />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/receipt/:txId" element={<Receipt />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/profit" element={<Profit />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      <Chatbot />
    </>
  )
}
