import { useStore } from '../store'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { getLast30Days, getLast7Days, calculateBMI } from '../utils/calculations'

const ACHIEVEMENTS = [
  { id: 'first_log', emoji: '🌟', title: 'צעד ראשון', desc: 'רשמת יום ראשון', condition: (streak) => streak >= 1 },
  { id: 'week_streak', emoji: '🔥', title: 'שבוע ברצף', desc: '7 ימים ברצף', condition: (streak) => streak >= 7 },
  { id: 'two_weeks', emoji: '💪', title: 'שבועיים ברצף', desc: '14 ימים ברצף', condition: (streak) => streak >= 14 },
  { id: 'month', emoji: '🏆', title: 'חודש שלם', desc: '30 ימים ברצף', condition: (streak) => streak >= 30 },
  { id: 'first_kg', emoji: '⚖️', title: 'קילו ראשון', desc: 'ירדת קילו אחד', condition: (s, loss) => loss >= 1 },
  { id: 'five_kg', emoji: '🎯', title: 'חמישה קילו', desc: 'ירדת 5 ק"ג', condition: (s, loss) => loss >= 5 },
  { id: 'ten_kg', emoji: '👑', title: 'עשרה קילו', desc: 'ירדת 10 ק"ג', condition: (s, loss) => loss >= 10 },
]

const MACRO_COLORS = ['#3b82f6', '#f59e0b', '#ef4444']

export default function Progress() {
  const profile = useStore(s => s.profile)
  const dailyLogs = useStore(s => s.dailyLogs)
  const streak = useStore(s => s.getStreak())

  const last30 = getLast30Days()
  const last7 = getLast7Days()

  // Weight trend
  const weightData = last30
    .map(d => {
      const log = dailyLogs[d]
      const label = new Date(d + 'T00:00:00').toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' })
      return { date: label, weight: log?.weight || null }
    })
    .filter(d => d.weight !== null)

  // Weekly calories
  const calorieData = last7.map(d => {
    const log = dailyLogs[d] || { meals: [], exercises: [] }
    const consumed = log.meals.reduce((s, m) => s + (m.calories || 0), 0)
    const burned = log.exercises.reduce((s, e) => s + (e.caloriesBurned || 0), 0)
    const label = new Date(d + 'T00:00:00').toLocaleDateString('he-IL', { weekday: 'short' })
    return { day: label, consumed, burned, net: consumed - burned }
  })

  // Macro breakdown (average last 7 days)
  const logsWithMeals = last7.map(d => dailyLogs[d]).filter(l => l?.meals?.length > 0)
  const avgMacros = logsWithMeals.length > 0
    ? logsWithMeals.reduce(
        (acc, log) => {
          const p = log.meals.reduce((s, m) => s + (m.protein || 0), 0)
          const c = log.meals.reduce((s, m) => s + (m.carbs || 0), 0)
          const f = log.meals.reduce((s, m) => s + (m.fat || 0), 0)
          return { protein: acc.protein + p, carbs: acc.carbs + c, fat: acc.fat + f }
        },
        { protein: 0, carbs: 0, fat: 0 }
      )
    : null

  const macroData = avgMacros
    ? [
        { name: 'חלבון', value: Math.round(avgMacros.protein / logsWithMeals.length), color: '#3b82f6' },
        { name: 'פחמימות', value: Math.round(avgMacros.carbs / logsWithMeals.length), color: '#f59e0b' },
        { name: 'שומן', value: Math.round(avgMacros.fat / logsWithMeals.length), color: '#ef4444' },
      ]
    : null

  // Loss calculation
  const recentWeights = last30.map(d => dailyLogs[d]?.weight).filter(Boolean)
  const latestWeight = recentWeights.length > 0 ? recentWeights[recentWeights.length - 1] : profile.startWeight
  const totalLoss = +(profile.startWeight - latestWeight).toFixed(1)

  // Days logged
  const daysLogged = last30.filter(d => (dailyLogs[d]?.meals?.length || 0) > 0).length
  const avgCalories = logsWithMeals.length > 0
    ? Math.round(logsWithMeals.reduce((s, l) => s + l.meals.reduce((a, m) => a + m.calories, 0), 0) / logsWithMeals.length)
    : 0

  // Activity summary
  const exerciseDays = last7.filter(d => (dailyLogs[d]?.exercises?.length || 0) > 0).length

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-4xl mx-auto" dir="rtl">
      <h1 className="text-2xl font-bold text-white">התקדמות 📈</h1>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <SummaryCard emoji="🔥" label="ימים ברצף" value={streak} color="text-orange-400" />
        <SummaryCard emoji="📅" label="ימים מעוקבים (30)" value={daysLogged} color="text-blue-400" />
        <SummaryCard emoji="📉" label='ירידה כוללת' value={`${Math.abs(totalLoss)} ק"ג`} color={totalLoss >= 0 ? 'text-brand-400' : 'text-red-400'} />
        <SummaryCard emoji="🍽️" label="ממוצע קל׳ יומי" value={avgCalories || '–'} color="text-purple-400" />
      </div>

      {/* Weekly activity */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-brand-400">{exerciseDays} / 7</p>
          <p className="text-gray-400 text-sm">ימי אימון שבועיים</p>
          <div className="flex gap-1 mt-2 justify-center">
            {last7.map((d, i) => (
              <div
                key={d}
                className={`w-7 h-7 rounded-md text-xs flex items-center justify-center ${
                  (dailyLogs[d]?.exercises?.length || 0) > 0 ? 'bg-brand-600 text-white' : 'bg-dark-500 text-gray-600'
                }`}
              >
                {new Date(d + 'T00:00:00').toLocaleDateString('he-IL', { weekday: 'narrow' })}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-blue-400">
            {last7.filter(d => (dailyLogs[d]?.water || 0) >= profile.waterGoal).length} / 7
          </p>
          <p className="text-gray-400 text-sm">ימי שתייה מלאה</p>
          <div className="flex gap-1 mt-2 justify-center">
            {last7.map((d) => (
              <div
                key={d}
                className={`w-7 h-7 rounded-md text-xs flex items-center justify-center ${
                  (dailyLogs[d]?.water || 0) >= profile.waterGoal ? 'bg-blue-600 text-white' : 'bg-dark-500 text-gray-600'
                }`}
              >
                💧
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Calorie chart */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-4">קלוריות שבועיות</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={calorieData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }}
              labelStyle={{ color: '#f9fafb' }}
            />
            <Bar dataKey="consumed" fill="#22c55e" name="צרכתי" radius={[3, 3, 0, 0]} />
            <Bar dataKey="burned" fill="#f59e0b" name="שרפתי" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-500 inline-block" /> קלוריות שנצרכו</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-500 inline-block" /> קלוריות שנשרפו</span>
        </div>
      </div>

      {/* Weight trend + Macros pie */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weight trend */}
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <h3 className="text-white font-semibold mb-4">מגמת משקל</h3>
          {weightData.length >= 2 ? (
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={weightData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <YAxis domain={['auto', 'auto']} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }} labelStyle={{ color: '#f9fafb' }} itemStyle={{ color: '#60a5fa' }} />
                <Line type="monotone" dataKey="weight" stroke="#60a5fa" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-44 flex items-center justify-center text-gray-500 text-sm">
              רשום לפחות 2 שקילות לצפייה
            </div>
          )}
        </div>

        {/* Macro pie */}
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <h3 className="text-white font-semibold mb-4">ממוצע מאקרו שבועי</h3>
          {macroData ? (
            <>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie data={macroData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} paddingAngle={3}>
                    {macroData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}g`]} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 text-xs">
                {macroData.map(m => (
                  <span key={m.name} className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: m.color }} />
                    {m.name}: {m.value}g
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="h-44 flex items-center justify-center text-gray-500 text-sm">
              אין נתוני תזונה להצגה
            </div>
          )}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-4">🏆 הישגים</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ACHIEVEMENTS.map(a => {
            const achieved = a.condition(streak, totalLoss)
            return (
              <div
                key={a.id}
                className={`rounded-xl p-4 text-center border transition-all ${
                  achieved
                    ? 'bg-brand-900/30 border-brand-700/50'
                    : 'bg-dark-600 border-dark-500 opacity-50'
                }`}
              >
                <p className={`text-3xl mb-2 ${!achieved && 'grayscale'}`}>{a.emoji}</p>
                <p className={`text-sm font-medium ${achieved ? 'text-brand-400' : 'text-gray-500'}`}>{a.title}</p>
                <p className="text-xs text-gray-500 mt-1">{a.desc}</p>
                {achieved && <p className="text-xs text-brand-500 mt-1">✓ הושג!</p>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ emoji, label, value, color }) {
  return (
    <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
      <span className="text-2xl">{emoji}</span>
      <p className={`text-xl font-bold mt-1 ${color}`}>{value}</p>
      <p className="text-gray-500 text-xs">{label}</p>
    </div>
  )
}
