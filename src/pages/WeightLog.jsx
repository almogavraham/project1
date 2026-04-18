import { useState } from 'react'
import { useStore } from '../store'
import { calculateBMI, getBMICategory, getLast30Days, formatDate } from '../utils/calculations'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'

export default function WeightLog() {
  const profile = useStore(s => s.profile)
  const getLog = useStore(s => s.getLog)
  const logWeight = useStore(s => s.logWeight)
  const dailyLogs = useStore(s => s.dailyLogs)

  const todayLog = getLog()
  const [newWeight, setNewWeight] = useState(todayLog.weight || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (!newWeight || newWeight < 20 || newWeight > 400) return
    logWeight(+newWeight)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  // Chart data - last 30 days
  const days = getLast30Days()
  const chartData = days
    .map(d => {
      const log = dailyLogs[d]
      const dateLabel = new Date(d + 'T00:00:00').toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' })
      return { date: dateLabel, weight: log?.weight || null, fullDate: d }
    })
    .filter(d => d.weight !== null)

  const currentWeight = todayLog.weight || profile.startWeight
  const bmi = calculateBMI(currentWeight, profile.height)
  const bmiInfo = getBMICategory(bmi)
  const totalLost = +(profile.startWeight - currentWeight).toFixed(1)

  // Weekly average
  const last7 = days.slice(-7).map(d => dailyLogs[d]?.weight).filter(Boolean)
  const weekAvg = last7.length ? +(last7.reduce((a, b) => a + b, 0) / last7.length).toFixed(1) : null

  // Min/max in data
  const weights = chartData.map(d => d.weight)
  const minWeight = weights.length ? Math.min(...weights) : null
  const maxWeight = weights.length ? Math.max(...weights) : null

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-dark-600 border border-dark-400 rounded-xl p-3 text-right" dir="rtl">
        <p className="text-gray-400 text-xs">{label}</p>
        <p className="text-white font-bold">{payload[0].value} ק"ג</p>
        <p className="text-gray-500 text-xs">BMI: {calculateBMI(payload[0].value, profile.height)}</p>
      </div>
    )
  }

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-3xl mx-auto" dir="rtl">
      <h1 className="text-2xl font-bold text-white">מעקב משקל ⚖️</h1>

      {/* Log today's weight */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h2 className="text-white font-semibold mb-4">רשום משקל היום</h2>
        <div className="flex gap-3">
          <div className="flex-1">
            <input
              type="number"
              value={newWeight}
              onChange={e => { setNewWeight(e.target.value); setSaved(false) }}
              placeholder="הכנס משקל (ק&quot;ג)"
              step="0.1" min="20" max="400"
              className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 text-lg font-bold"
            />
          </div>
          <button
            onClick={handleSave}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              saved
                ? 'bg-brand-700 text-brand-300'
                : 'bg-brand-600 hover:bg-brand-500 text-white'
            }`}
          >
            {saved ? '✓ נשמר' : 'שמור'}
          </button>
        </div>
        {todayLog.weight && (
          <p className="text-gray-400 text-sm mt-2">
            משקל נרשם היום: <span className="text-white font-medium">{todayLog.weight} ק"ג</span>
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-white">{currentWeight}</p>
          <p className="text-gray-500 text-xs">ק"ג נוכחי</p>
        </div>
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-brand-400">{profile.targetWeight}</p>
          <p className="text-gray-500 text-xs">ק"ג יעד</p>
        </div>
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className={`text-2xl font-bold ${totalLost >= 0 ? 'text-brand-400' : 'text-red-400'}`}>
            {totalLost >= 0 ? '-' : '+'}{Math.abs(totalLost)}
          </p>
          <p className="text-gray-500 text-xs">ק"ג ירידה</p>
        </div>
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold" style={{ color: bmiInfo.color }}>{bmi}</p>
          <p className="text-gray-500 text-xs">BMI</p>
        </div>
      </div>

      {/* BMI info */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-white font-semibold">מדד מסת גוף (BMI)</h3>
          <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: bmiInfo.color + '33', color: bmiInfo.color }}>
            {bmiInfo.label}
          </span>
        </div>
        <div className="relative w-full bg-gradient-to-l from-red-600 via-yellow-500 via-green-500 to-blue-500 rounded-full h-4 mb-2">
          <div
            className="absolute top-0 w-4 h-4 bg-white rounded-full border-2 border-dark-700 shadow-lg transition-all"
            style={{ right: `${Math.min(96, Math.max(2, ((bmi - 15) / 25) * 100))}%` }}
          />
        </div>
        <div className="grid grid-cols-4 text-xs text-center text-gray-500">
          <span>תת-משקל<br/>&lt;18.5</span>
          <span>תקין<br/>18.5-25</span>
          <span>עודף<br/>25-30</span>
          <span>השמנה<br/>&gt;30</span>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-dark-600 rounded-xl p-3">
            <p className="text-gray-400 text-xs">טווח BMI תקין</p>
            <p className="text-white font-medium">
              {+(18.5 * (profile.height / 100) ** 2).toFixed(1)} - {+(25 * (profile.height / 100) ** 2).toFixed(1)} ק"ג
            </p>
          </div>
          <div className="bg-dark-600 rounded-xl p-3">
            <p className="text-gray-400 text-xs">ממוצע שבועי</p>
            <p className="text-white font-medium">{weekAvg ? `${weekAvg} ק"ג` : 'אין נתונים'}</p>
          </div>
        </div>
      </div>

      {/* Weight chart */}
      {chartData.length >= 2 ? (
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
          <h3 className="text-white font-semibold mb-4">גרף משקל (30 ימים אחרונים)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                tickFormatter={v => `${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={profile.targetWeight} stroke="#22c55e" strokeDasharray="5 5" label={{ value: 'יעד', fill: '#22c55e', fontSize: 11 }} />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#60a5fa"
                strokeWidth={2.5}
                dot={{ fill: '#3b82f6', r: 4, strokeWidth: 2, stroke: '#1e3a5f' }}
                activeDot={{ r: 6, fill: '#60a5fa' }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-3 mt-3 text-center text-sm">
            <div>
              <p className="text-gray-500 text-xs">נמוך ביותר</p>
              <p className="text-blue-400 font-bold">{minWeight} ק"ג</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">נקודת התחלה</p>
              <p className="text-gray-300 font-bold">{profile.startWeight} ק"ג</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">גבוה ביותר</p>
              <p className="text-red-400 font-bold">{maxWeight} ק"ג</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-8 text-center">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-gray-400">רשום לפחות 2 שקילות לצפייה בגרף</p>
        </div>
      )}

      {/* Weight history */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 overflow-hidden">
        <div className="p-4 border-b border-dark-500">
          <h3 className="text-white font-semibold">היסטוריית שקילות</h3>
        </div>
        {chartData.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-gray-400 text-sm">לא נרשמו שקילות עדיין</p>
          </div>
        ) : (
          <div className="divide-y divide-dark-500">
            {[...chartData].reverse().map((d, i) => {
              const prevWeight = chartData[chartData.length - 2 - i]?.weight
              const diff = prevWeight ? +(d.weight - prevWeight).toFixed(1) : null
              return (
                <div key={d.fullDate} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="text-gray-200 text-sm">{d.date}</p>
                    <p className="text-gray-500 text-xs">BMI: {calculateBMI(d.weight, profile.height)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {diff !== null && (
                      <span className={`text-xs font-medium ${diff <= 0 ? 'text-brand-400' : 'text-red-400'}`}>
                        {diff <= 0 ? '↓' : '↑'} {Math.abs(diff)} ק"ג
                      </span>
                    )}
                    <span className="text-white font-bold">{d.weight} ק"ג</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
