import { useStore } from '../store'

const GLASS_ML = 250

export default function WaterTracker() {
  const profile = useStore(s => s.profile)
  const getLog = useStore(s => s.getLog)
  const addWater = useStore(s => s.addWater)
  const setWater = useStore(s => s.setWater)
  const updateProfile = useStore(s => s.updateProfile)

  const todayLog = getLog()
  const water = todayLog.water || 0
  const goal = profile.waterGoal || 8
  const pct = Math.min(100, (water / goal) * 100)
  const totalMl = water * GLASS_ML

  const QUICK_AMOUNTS = [
    { label: '1 כוס', amount: 1, emoji: '🥤' },
    { label: '2 כוסות', amount: 2, emoji: '🥤🥤' },
    { label: 'בקבוק (500ml)', amount: 2, emoji: '🍶' },
    { label: 'ליטר', amount: 4, emoji: '💧' },
  ]

  const benefits = [
    { emoji: '⚡', text: 'מגביר חילוף חומרים ב-3%' },
    { emoji: '🧠', text: 'משפר ריכוז וקוגניציה' },
    { emoji: '🏃', text: 'מסייע בביצועי ספורט' },
    { emoji: '💪', text: 'מפחית רעב ותאבון' },
    { emoji: '✨', text: 'משפר גוון ולחות עור' },
  ]

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-2xl mx-auto" dir="rtl">
      <h1 className="text-2xl font-bold text-white">מעקב שתייה 💧</h1>

      {/* Main water display */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-6 text-center">
        {/* Animated water cup */}
        <div className="relative mx-auto mb-6" style={{ width: 160, height: 200 }}>
          <svg viewBox="0 0 160 200" className="absolute inset-0">
            {/* Cup outline */}
            <path d="M20 30 L10 190 L150 190 L140 30 Z" fill="none" stroke="#374151" strokeWidth="3" strokeLinejoin="round" />
            {/* Water fill */}
            <clipPath id="cupClip">
              <path d="M20 30 L10 190 L150 190 L140 30 Z" />
            </clipPath>
            <rect
              clipPath="url(#cupClip)"
              x="0" y={190 - (160 * pct / 100)}
              width="160" height={160 * pct / 100}
              fill="url(#waterGrad)"
              className="transition-all duration-500"
            />
            <defs>
              <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            {/* Percentage text */}
            <text x="80" y="110" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">
              {Math.round(pct)}%
            </text>
            <text x="80" y="135" textAnchor="middle" fill="#d1d5db" fontSize="11">
              {totalMl} מ"ל
            </text>
          </svg>
        </div>

        <p className="text-3xl font-bold text-blue-400 mb-1">{water} / {goal}</p>
        <p className="text-gray-400 mb-2">כוסות (250 מ"ל)</p>
        {water >= goal ? (
          <p className="text-brand-400 font-semibold">🎉 הגעת ליעד המים היומי!</p>
        ) : (
          <p className="text-gray-400 text-sm">נותרו {goal - water} כוסות ליעד</p>
        )}
      </div>

      {/* Glasses grid */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-4">כוסות שתייה</h3>
        <div className="grid grid-cols-8 gap-2">
          {Array.from({ length: goal }, (_, i) => (
            <button
              key={i}
              onClick={() => setWater(i < water ? i : i + 1)}
              className={`aspect-square rounded-lg transition-all text-lg flex items-center justify-center ${
                i < water
                  ? 'bg-blue-500 hover:bg-blue-400 shadow-lg shadow-blue-900/40'
                  : 'bg-dark-600 border border-dark-400 hover:border-blue-500 text-gray-600'
              }`}
            >
              {i < water ? '💧' : '○'}
            </button>
          ))}
        </div>
      </div>

      {/* Quick add buttons */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-4">הוספה מהירה</h3>
        <div className="grid grid-cols-2 gap-3">
          {QUICK_AMOUNTS.map(qa => (
            <button
              key={qa.label}
              onClick={() => addWater(qa.amount)}
              className="bg-blue-900/20 hover:bg-blue-900/40 border border-blue-800/30 hover:border-blue-600/50 rounded-xl p-4 text-center transition-all"
            >
              <span className="text-2xl mb-1 block">{qa.emoji}</span>
              <p className="text-gray-200 text-sm font-medium">{qa.label}</p>
              <p className="text-gray-500 text-xs">+{qa.amount * GLASS_ML} מ"ל</p>
            </button>
          ))}
        </div>

        <div className="flex gap-3 mt-3">
          <button
            onClick={() => addWater(-1)}
            disabled={water <= 0}
            className="flex-1 py-3 bg-dark-600 hover:bg-dark-500 border border-dark-400 text-gray-300 rounded-xl text-sm transition-colors disabled:opacity-40"
          >
            − הסר כוס
          </button>
          <button
            onClick={() => addWater(1)}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium text-sm transition-colors"
          >
            + הוסף כוס
          </button>
        </div>
      </div>

      {/* Goal settings */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-3">יעד שתייה יומי</h3>
        <p className="text-gray-400 text-sm mb-3">כוסות ליום: {goal}</p>
        <input
          type="range"
          min="4" max="16" step="1"
          value={goal}
          onChange={e => updateProfile({ waterGoal: +e.target.value })}
          className="w-full accent-blue-500"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>4 כוסות (1L)</span>
          <span>16 כוסות (4L)</span>
        </div>
        <p className="text-gray-500 text-xs mt-2">
          המלצה: כ-35 מ"ל לכל ק"ג משקל גוף ≈ {Math.round((todayLog.weight || profile.startWeight) * 35 / 250)} כוסות
        </p>
      </div>

      {/* Benefits */}
      <div className="bg-gradient-to-br from-blue-900/20 to-dark-700 rounded-2xl border border-blue-800/30 p-5">
        <h3 className="text-white font-semibold mb-3">יתרונות שתיית מים 💡</h3>
        <div className="space-y-2">
          {benefits.map(b => (
            <div key={b.text} className="flex items-center gap-3">
              <span className="text-lg">{b.emoji}</span>
              <span className="text-gray-300 text-sm">{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
