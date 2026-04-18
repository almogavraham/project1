import { NavLink } from 'react-router-dom'
import { useStore } from '../store'
import { calculateBMI, getBMICategory } from '../utils/calculations'

const navItems = [
  { to: '/', label: 'לוח בקרה', icon: '📊' },
  { to: '/food', label: 'מזון', icon: '🍽️' },
  { to: '/exercise', label: 'אימונים', icon: '🏋️' },
  { to: '/water', label: 'מים', icon: '💧' },
  { to: '/weight', label: 'משקל', icon: '⚖️' },
  { to: '/progress', label: 'התקדמות', icon: '📈' },
  { to: '/settings', label: 'הגדרות', icon: '⚙️' },
]

export default function Sidebar({ onClose }) {
  const profile = useStore(s => s.profile)
  const getLog = useStore(s => s.getLog)
  const todayLog = getLog()
  const currentWeight = todayLog.weight || profile.startWeight
  const bmi = calculateBMI(currentWeight, profile.height)
  const bmiInfo = getBMICategory(bmi)
  const streak = useStore(s => s.getStreak())

  return (
    <aside className="flex flex-col h-full bg-dark-700 border-r border-dark-400">
      {/* Logo */}
      <div className="p-6 border-b border-dark-400">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-xl">
            🔥
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-none">FitTrack</h1>
            <p className="text-gray-400 text-xs">מעקב כושר חכם</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="p-4 mx-4 my-3 bg-dark-600 rounded-xl border border-dark-400">
        <p className="text-brand-400 font-semibold text-sm">שלום, {profile.name || 'משתמש'} 👋</p>
        <div className="flex items-center gap-3 mt-2">
          <div className="text-center">
            <p className="text-white font-bold text-sm">{currentWeight} ק"ג</p>
            <p className="text-gray-500 text-xs">משקל</p>
          </div>
          <div className="w-px h-8 bg-dark-400" />
          <div className="text-center">
            <p className="font-bold text-sm" style={{ color: bmiInfo.color }}>{bmi}</p>
            <p className="text-gray-500 text-xs">BMI</p>
          </div>
          <div className="w-px h-8 bg-dark-400" />
          <div className="text-center">
            <p className="text-orange-400 font-bold text-sm">🔥 {streak}</p>
            <p className="text-gray-500 text-xs">ימים ברצף</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-brand-600/20 text-brand-400 border border-brand-600/30'
                  : 'text-gray-400 hover:text-white hover:bg-dark-500'
              }`
            }
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Goal progress */}
      <div className="p-4 m-4 bg-gradient-to-br from-brand-900/40 to-dark-600 rounded-xl border border-brand-800/30">
        <p className="text-gray-400 text-xs mb-1">יעד משקל</p>
        <div className="flex justify-between items-end mb-2">
          <p className="text-white font-bold">{currentWeight} ק"ג</p>
          <p className="text-brand-400 text-sm">🎯 {profile.targetWeight} ק"ג</p>
        </div>
        <div className="w-full bg-dark-400 rounded-full h-2">
          {(() => {
            const start = profile.startWeight
            const target = profile.targetWeight
            const current = currentWeight
            const total = Math.abs(start - target)
            const done = Math.abs(start - current)
            const pct = total > 0 ? Math.min(100, Math.max(0, (done / total) * 100)) : 0
            return (
              <div
                className="bg-gradient-to-r from-brand-600 to-brand-400 h-2 rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            )
          })()}
        </div>
        <p className="text-gray-500 text-xs mt-1">
          נותרו {Math.max(0, +(currentWeight - profile.targetWeight).toFixed(1))} ק"ג
        </p>
      </div>
    </aside>
  )
}
