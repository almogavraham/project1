import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { calculateBMI, getBMICategory, getTodayKey, getLast7Days, formatDate } from '../utils/calculations'
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from 'recharts'

const TIPS = [
  'שתו לפחות 8 כוסות מים ביום לשיפור חילוף חומרים',
  'ארוחת בוקר עשירה בחלבון תפחית רעב לאורך היום',
  'שינה של 7-8 שעות קריטית לירידה במשקל',
  'הסירו נשנושים מהמסך - אכלו בתשומת לב',
  'פעילות גופנית של 30 דקות ביום מגבירה חילוף חומרים',
  'אכלו לאט — לוקח 20 דקות לגוף להרגיש שבע',
  'הכינו אוכל מראש לשבוע — תמנעו מאוכל מהיר',
]

function CalorieRing({ consumed, goal, burned }) {
  const net = consumed - burned
  const pct = Math.min(100, (net / goal) * 100)
  const remaining = Math.max(0, goal - net)
  const over = net > goal

  const data = [{ value: pct, fill: over ? '#ef4444' : '#22c55e' }]

  return (
    <div className="relative flex items-center justify-center" style={{ height: 180 }}>
      <ResponsiveContainer width="100%" height={180}>
        <RadialBarChart
          innerRadius="70%" outerRadius="100%"
          startAngle={225} endAngle={-45}
          data={[{ value: 100, fill: '#1f2937' }, { value: pct, fill: over ? '#ef4444' : '#22c55e' }]}
          barSize={14}
        >
          <RadialBar dataKey="value" cornerRadius={8} background={{ fill: '#1a2235' }} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute text-center">
        <p className="text-3xl font-bold text-white">{remaining}</p>
        <p className="text-gray-400 text-xs">קלוריות נותרו</p>
        {over && <p className="text-red-400 text-xs mt-1">חרגת ב-{net - goal}</p>}
      </div>
    </div>
  )
}

function MacroBar({ label, current, goal, color }) {
  const pct = Math.min(100, goal > 0 ? (current / goal) * 100 : 0)
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="text-gray-300">{Math.round(current)}g / {goal}g</span>
      </div>
      <div className="w-full bg-dark-500 rounded-full h-2">
        <div
          className="h-2 rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export default function Dashboard() {
  const profile = useStore(s => s.profile)
  const getLog = useStore(s => s.getLog)
  const dailyLogs = useStore(s => s.dailyLogs)
  const streak = useStore(s => s.getStreak())
  const getTodayCalories = useStore(s => s.getTodayCalories)
  const getTodayMacros = useStore(s => s.getTodayMacros)

  const todayLog = getLog()
  const { consumed, burned, net } = getTodayCalories()
  const macros = getTodayMacros()
  const currentWeight = todayLog.weight || profile.startWeight
  const bmi = calculateBMI(currentWeight, profile.height)
  const bmiInfo = getBMICategory(bmi)
  const tip = TIPS[new Date().getDay() % TIPS.length]

  // Weekly calorie chart data
  const weekDays = getLast7Days()
  const weekData = weekDays.map(d => {
    const log = dailyLogs[d] || { meals: [], exercises: [] }
    const cal = log.meals.reduce((s, m) => s + (m.calories || 0), 0)
    const dayLabel = new Date(d + 'T00:00:00').toLocaleDateString('he-IL', { weekday: 'short' })
    return { day: dayLabel, calories: cal, goal: profile.dailyCalorieGoal }
  })

  const totalLost = +(profile.startWeight - currentWeight).toFixed(1)
  const weeksActive = profile.setupDate
    ? Math.ceil((new Date() - new Date(profile.setupDate)) / (1000 * 60 * 60 * 24 * 7))
    : 0

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6 max-w-5xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-white">
            שלום, {profile.name} 👋
          </h1>
          <p className="text-gray-400 text-sm">
            {new Date().toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-dark-600 px-3 py-2 rounded-xl border border-dark-400">
          <span className="text-orange-400 text-lg">🔥</span>
          <span className="text-white font-bold">{streak}</span>
          <span className="text-gray-400 text-xs">ימים</span>
        </div>
      </div>

      {/* Daily tip */}
      <div className="bg-gradient-to-l from-brand-900/30 to-dark-700 border border-brand-800/40 rounded-xl p-4">
        <p className="text-brand-400 text-xs font-semibold mb-1">💡 טיפ יומי</p>
        <p className="text-gray-300 text-sm">{tip}</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard emoji="⚖️" label="משקל נוכחי" value={`${currentWeight} ק"ג`} color="text-white" />
        <StatCard emoji="🎯" label="יעד" value={`${profile.targetWeight} ק"ג`} color="text-brand-400" />
        <StatCard
          emoji="📉"
          label={totalLost >= 0 ? 'ירידה כוללת' : 'עלייה כוללת'}
          value={`${Math.abs(totalLost)} ק"ג`}
          color={totalLost >= 0 ? 'text-brand-400' : 'text-red-400'}
        />
        <StatCard emoji="🏃" label="שבועות פעיל" value={weeksActive} color="text-blue-400" />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Calorie ring */}
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <h3 className="text-white font-semibold mb-1">קלוריות היום</h3>
          <p className="text-gray-400 text-xs mb-3">יעד: {profile.dailyCalorieGoal} קל׳</p>
          <CalorieRing consumed={consumed} goal={profile.dailyCalorieGoal} burned={burned} />
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="text-center">
              <p className="text-brand-400 font-bold">{consumed}</p>
              <p className="text-gray-500 text-xs">אכלתי</p>
            </div>
            <div className="text-center">
              <p className="text-orange-400 font-bold">{burned}</p>
              <p className="text-gray-500 text-xs">שרפתי</p>
            </div>
            <div className="text-center">
              <p className={`font-bold ${net > profile.dailyCalorieGoal ? 'text-red-400' : 'text-white'}`}>{net}</p>
              <p className="text-gray-500 text-xs">נטו</p>
            </div>
          </div>
        </div>

        {/* Macros */}
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-semibold">מאקרו-נוטריינטים</h3>
            <Link to="/food" className="text-brand-400 text-xs hover:underline">הוסף מזון</Link>
          </div>
          <div className="space-y-4">
            <MacroBar label="חלבון 🥩" current={macros.protein} goal={profile.protein} color="#3b82f6" />
            <MacroBar label="פחמימות 🍞" current={macros.carbs} goal={profile.carbs} color="#f59e0b" />
            <MacroBar label='שומן 🥑' current={macros.fat} goal={profile.fat} color="#ef4444" />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="text-center bg-blue-900/20 rounded-lg p-2 border border-blue-900/40">
              <p className="text-blue-400 font-bold text-sm">{Math.round(macros.protein)}g</p>
              <p className="text-gray-500 text-xs">חלבון</p>
            </div>
            <div className="text-center bg-yellow-900/20 rounded-lg p-2 border border-yellow-900/40">
              <p className="text-yellow-400 font-bold text-sm">{Math.round(macros.carbs)}g</p>
              <p className="text-gray-500 text-xs">פחמימות</p>
            </div>
            <div className="text-center bg-red-900/20 rounded-lg p-2 border border-red-900/40">
              <p className="text-red-400 font-bold text-sm">{Math.round(macros.fat)}g</p>
              <p className="text-gray-500 text-xs">שומן</p>
            </div>
          </div>
        </div>

        {/* BMI + Water */}
        <div className="space-y-3">
          {/* BMI Card */}
          <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-semibold">BMI</h3>
                <p className="text-4xl font-bold mt-1" style={{ color: bmiInfo.color }}>{bmi}</p>
                <p className="text-sm mt-1" style={{ color: bmiInfo.color }}>{bmiInfo.label}</p>
              </div>
              <div className="text-4xl">⚖️</div>
            </div>
            <div className="mt-3 w-full bg-dark-500 rounded-full h-2 relative overflow-hidden">
              <div className="absolute h-2 w-full" style={{
                background: 'linear-gradient(to left, #ef4444 0%, #f59e0b 25%, #22c55e 50%, #3b82f6 75%)',
              }} />
              <div
                className="absolute top-0 w-1 h-2 bg-white"
                style={{ right: `${Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100))}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>15</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>40</span>
            </div>
          </div>

          {/* Water Card */}
          <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white font-semibold">מים 💧</h3>
              <Link to="/water" className="text-blue-400 text-xs hover:underline">הוסף</Link>
            </div>
            <div className="flex items-end gap-1 mb-2">
              {Array.from({ length: profile.waterGoal }, (_, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-md transition-all ${
                    i < todayLog.water ? 'bg-blue-500' : 'bg-dark-500'
                  }`}
                  style={{ height: 24 }}
                />
              ))}
            </div>
            <p className="text-blue-400 font-bold">{todayLog.water} / {profile.waterGoal} כוסות</p>
          </div>
        </div>
      </div>

      {/* Weekly calories chart */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-4">קלוריות שבועיות</h3>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={weekData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }}
              labelStyle={{ color: '#f9fafb' }}
              itemStyle={{ color: '#22c55e' }}
              formatter={(v) => [`${v} קל׳`, 'קלוריות']}
            />
            <Bar dataKey="calories" radius={[4, 4, 0, 0]}>
              {weekData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.calories > entry.goal ? '#ef4444' : entry.calories > 0 ? '#22c55e' : '#374151'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-500 inline-block" /> תחת היעד</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500 inline-block" /> מעל היעד</span>
        </div>
      </div>

      {/* Recent meals & exercises */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-semibold">ארוחות היום 🍽️</h3>
            <Link to="/food" className="text-brand-400 text-xs hover:underline">ראה הכל</Link>
          </div>
          {todayLog.meals.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-gray-400 text-sm">לא נרשמו ארוחות היום</p>
              <Link to="/food" className="mt-3 inline-block text-brand-400 text-sm hover:underline">
                הוסף ארוחה +
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {todayLog.meals.slice(0, 4).map(meal => (
                <div key={meal.id} className="flex justify-between items-center py-2 border-b border-dark-500">
                  <div>
                    <p className="text-gray-200 text-sm">{meal.name}</p>
                    <p className="text-gray-500 text-xs">{meal.mealTypeLabel}</p>
                  </div>
                  <span className="text-brand-400 font-medium text-sm">{meal.calories} קל׳</span>
                </div>
              ))}
              {todayLog.meals.length > 4 && (
                <p className="text-gray-500 text-xs text-center">ועוד {todayLog.meals.length - 4} פריטים</p>
              )}
            </div>
          )}
        </div>

        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-semibold">אימונים היום 🏋️</h3>
            <Link to="/exercise" className="text-brand-400 text-xs hover:underline">ראה הכל</Link>
          </div>
          {todayLog.exercises.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-gray-400 text-sm">לא נרשמו אימונים היום</p>
              <Link to="/exercise" className="mt-3 inline-block text-brand-400 text-sm hover:underline">
                הוסף אימון +
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {todayLog.exercises.map(ex => (
                <div key={ex.id} className="flex justify-between items-center py-2 border-b border-dark-500">
                  <div>
                    <p className="text-gray-200 text-sm">{ex.name}</p>
                    <p className="text-gray-500 text-xs">{ex.duration} דקות</p>
                  </div>
                  <span className="text-orange-400 font-medium text-sm">-{ex.caloriesBurned} קל׳</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({ emoji, label, value, color }) {
  return (
    <div className="bg-dark-700 border border-dark-400 rounded-xl p-4">
      <p className="text-gray-400 text-xs mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span className="text-lg">{emoji}</span>
        <span className={`text-lg font-bold ${color}`}>{value}</span>
      </div>
    </div>
  )
}
