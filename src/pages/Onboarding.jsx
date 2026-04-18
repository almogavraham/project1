import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import {
  calculateBMI,
  getBMICategory,
  calculateBMR,
  calculateTDEE,
  calculateDailyCalorieGoal,
  calculateMacros,
  getWeeksToGoal,
} from '../utils/calculations'

const STEPS = [
  { id: 'welcome', title: 'ברוך הבא!' },
  { id: 'personal', title: 'פרטים אישיים' },
  { id: 'body', title: 'נתוני גוף' },
  { id: 'goal', title: 'יעד' },
  { id: 'activity', title: 'רמת פעילות' },
  { id: 'summary', title: 'סיכום' },
]

const ACTIVITY_OPTIONS = [
  { value: 'sedentary', label: 'יושבני', desc: 'עבודת משרד, כמעט ללא פעילות', emoji: '🛋️' },
  { value: 'light', label: 'קל', desc: 'פעילות 1-3 ימים בשבוע', emoji: '🚶' },
  { value: 'moderate', label: 'בינוני', desc: 'פעילות 3-5 ימים בשבוע', emoji: '🏃' },
  { value: 'very_active', label: 'פעיל מאוד', desc: 'פעילות כבדה 6-7 ימים', emoji: '🏋️' },
  { value: 'extra_active', label: 'אתלטי', desc: 'ספורטאי / עבודה פיזית כבדה', emoji: '🏆' },
]

const GOAL_OPTIONS = [
  { value: 'lose', label: 'ירידה במשקל', emoji: '📉', color: 'from-orange-500 to-red-500' },
  { value: 'maintain', label: 'שמירה על משקל', emoji: '⚖️', color: 'from-blue-500 to-indigo-500' },
  { value: 'gain', label: 'עלייה במשקל', emoji: '📈', color: 'from-green-500 to-emerald-500' },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const completeSetup = useStore(s => s.completeSetup)
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    name: '',
    age: 25,
    gender: 'male',
    height: 170,
    startWeight: 80,
    targetWeight: 70,
    activityLevel: 'moderate',
    goalType: 'lose',
    weeklyGoal: 0.5,
    waterGoal: 8,
  })

  const update = (field, value) => setData(d => ({ ...d, [field]: value }))

  const handleFinish = () => {
    completeSetup(data)
    navigate('/')
  }

  const bmi = calculateBMI(data.startWeight, data.height)
  const bmiInfo = getBMICategory(bmi)

  const canNext = () => {
    if (step === 1) return data.name.trim().length >= 2 && data.age >= 10 && data.age <= 100
    if (step === 2) return data.height >= 100 && data.startWeight >= 30
    return true
  }

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-lg">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {STEPS.map((s, i) => (
              <div
                key={s.id}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i < step ? 'bg-brand-500 text-white'
                  : i === step ? 'bg-brand-600 text-white ring-4 ring-brand-900'
                  : 'bg-dark-500 text-gray-500'
                }`}
              >
                {i < step ? '✓' : i + 1}
              </div>
            ))}
          </div>
          <div className="w-full bg-dark-500 rounded-full h-1.5">
            <div
              className="bg-gradient-to-r from-brand-600 to-brand-400 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-dark-700 rounded-2xl border border-dark-400 p-8 shadow-2xl animate-slide-up">
          {/* Step 0: Welcome */}
          {step === 0 && (
            <div className="text-center">
              <div className="text-6xl mb-4">🔥</div>
              <h2 className="text-3xl font-bold text-white mb-3">ברוך הבא ל-FitTrack!</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                האפליקציה החכמה שתעזור לך להשיג את יעדי הכושר שלך.
                עקוב אחר קלוריות, אימונים ומשקל — כל מה שצריך במקום אחד.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { emoji: '🍽️', label: 'מעקב תזונה' },
                  { emoji: '🏋️', label: 'מעקב אימונים' },
                  { emoji: '📊', label: 'דוחות התקדמות' },
                ].map(f => (
                  <div key={f.label} className="bg-dark-600 rounded-xl p-3 text-center">
                    <div className="text-2xl mb-1">{f.emoji}</div>
                    <p className="text-gray-300 text-xs">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Personal info */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">ספר לנו עליך</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">שם</label>
                  <input
                    type="text"
                    value={data.name}
                    onChange={e => update('name', e.target.value)}
                    placeholder="הכנס את שמך"
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">גיל</label>
                  <input
                    type="number"
                    value={data.age}
                    onChange={e => update('age', +e.target.value)}
                    min="10" max="100"
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-3">מגדר</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[{ value: 'male', label: 'זכר', emoji: '👨' }, { value: 'female', label: 'נקבה', emoji: '👩' }].map(g => (
                      <button
                        key={g.value}
                        onClick={() => update('gender', g.value)}
                        className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                          data.gender === g.value
                            ? 'border-brand-500 bg-brand-600/20 text-brand-400'
                            : 'border-dark-400 bg-dark-600 text-gray-400 hover:border-dark-300'
                        }`}
                      >
                        {g.emoji} {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Body measurements */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">נתוני גוף</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">גובה (ס"מ)</label>
                  <input
                    type="number"
                    value={data.height}
                    onChange={e => update('height', +e.target.value)}
                    min="100" max="250"
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">משקל נוכחי (ק"ג)</label>
                  <input
                    type="number"
                    value={data.startWeight}
                    onChange={e => update('startWeight', +e.target.value)}
                    min="30" max="300" step="0.1"
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
                {data.height > 0 && data.startWeight > 0 && (
                  <div className="bg-dark-600 rounded-xl p-4 border border-dark-400">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">BMI שלך</span>
                      <span className="text-2xl font-bold" style={{ color: bmiInfo.color }}>{bmi}</span>
                    </div>
                    <p className="text-sm mt-1" style={{ color: bmiInfo.color }}>{bmiInfo.label}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Goal */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">מה המטרה שלך?</h2>
              <div className="space-y-3 mb-6">
                {GOAL_OPTIONS.map(g => (
                  <button
                    key={g.value}
                    onClick={() => update('goalType', g.value)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                      data.goalType === g.value
                        ? 'border-brand-500 bg-brand-600/20'
                        : 'border-dark-400 bg-dark-600 hover:border-dark-300'
                    }`}
                  >
                    <span className="text-2xl">{g.emoji}</span>
                    <span className={`font-medium ${data.goalType === g.value ? 'text-brand-400' : 'text-gray-300'}`}>
                      {g.label}
                    </span>
                    {data.goalType === g.value && <span className="mr-auto text-brand-400">✓</span>}
                  </button>
                ))}
              </div>
              {data.goalType !== 'maintain' && (
                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    משקל יעד (ק"ג)
                  </label>
                  <input
                    type="number"
                    value={data.targetWeight}
                    onChange={e => update('targetWeight', +e.target.value)}
                    min="30" max="300" step="0.1"
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 transition-colors"
                  />
                  <div className="mt-3">
                    <label className="block text-gray-300 text-sm mb-2">
                      קצב: {data.weeklyGoal} ק"ג / שבוע
                    </label>
                    <input
                      type="range"
                      min="0.25" max="1" step="0.25"
                      value={data.weeklyGoal}
                      onChange={e => update('weeklyGoal', +e.target.value)}
                      className="w-full accent-brand-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0.25 ק"ג</span>
                      <span>1 ק"ג</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Activity level */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">רמת פעילות</h2>
              <div className="space-y-2">
                {ACTIVITY_OPTIONS.map(a => (
                  <button
                    key={a.value}
                    onClick={() => update('activityLevel', a.value)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all text-right ${
                      data.activityLevel === a.value
                        ? 'border-brand-500 bg-brand-600/20'
                        : 'border-dark-400 bg-dark-600 hover:border-dark-300'
                    }`}
                  >
                    <span className="text-xl">{a.emoji}</span>
                    <div className="flex-1">
                      <p className={`font-medium ${data.activityLevel === a.value ? 'text-brand-400' : 'text-gray-300'}`}>
                        {a.label}
                      </p>
                      <p className="text-gray-500 text-xs">{a.desc}</p>
                    </div>
                    {data.activityLevel === a.value && <span className="text-brand-400">✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Summary */}
          {step === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">הכל מוכן, {data.name}! 🎉</h2>
              <p className="text-gray-400 mb-6 text-sm">הנה תוכנית ההתחלה שלך:</p>
              <SummaryView data={data} />
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <button
                onClick={() => setStep(s => s - 1)}
                className="px-6 py-2.5 text-gray-400 hover:text-white border border-dark-400 hover:border-dark-300 rounded-xl transition-colors"
              >
                חזור
              </button>
            ) : (
              <div />
            )}
            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={!canNext()}
                className="px-8 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                המשך
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="px-8 py-2.5 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white rounded-xl font-bold transition-all"
              >
                התחל עכשיו! 🚀
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function SummaryView({ data }) {
  const bmr = calculateBMR(data.startWeight, data.height, data.age, data.gender)
  const tdee = calculateTDEE(bmr, data.activityLevel)
  const dailyCal = calculateDailyCalorieGoal(tdee, data.goalType, data.weeklyGoal)
  const macros = calculateMacros(dailyCal, data.goalType)
  const bmi = calculateBMI(data.startWeight, data.height)
  const bmiInfo = getBMICategory(bmi)
  const weeks = data.goalType !== 'maintain'
    ? getWeeksToGoal(data.startWeight, data.targetWeight, data.weeklyGoal)
    : null

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-dark-600 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-brand-400">{dailyCal}</p>
          <p className="text-gray-400 text-xs">קלוריות ליום</p>
        </div>
        <div className="bg-dark-600 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold" style={{ color: bmiInfo.color }}>{bmi}</p>
          <p className="text-gray-400 text-xs">BMI</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-dark-600 rounded-xl p-3 text-center border border-blue-900/40">
          <p className="text-lg font-bold text-blue-400">{macros.protein}g</p>
          <p className="text-gray-500 text-xs">חלבון</p>
        </div>
        <div className="bg-dark-600 rounded-xl p-3 text-center border border-yellow-900/40">
          <p className="text-lg font-bold text-yellow-400">{macros.carbs}g</p>
          <p className="text-gray-500 text-xs">פחמימות</p>
        </div>
        <div className="bg-dark-600 rounded-xl p-3 text-center border border-red-900/40">
          <p className="text-lg font-bold text-red-400">{macros.fat}g</p>
          <p className="text-gray-500 text-xs">שומן</p>
        </div>
      </div>
      {weeks && (
        <div className="bg-gradient-to-r from-brand-900/40 to-dark-600 rounded-xl p-4 border border-brand-800/30 text-center">
          <p className="text-brand-400 font-bold text-lg">🎯 ~{weeks} שבועות</p>
          <p className="text-gray-400 text-sm">להגעה ליעד ({data.targetWeight} ק"ג)</p>
        </div>
      )}
    </div>
  )
}
