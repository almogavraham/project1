import { useState } from 'react'
import { useStore } from '../store'
import { calculateBMR, calculateTDEE, calculateDailyCalorieGoal, calculateMacros } from '../utils/calculations'

const ACTIVITY_OPTIONS = [
  { value: 'sedentary', label: 'יושבני', desc: 'כמעט ללא פעילות' },
  { value: 'light', label: 'קל', desc: '1-3 ימים פעיל' },
  { value: 'moderate', label: 'בינוני', desc: '3-5 ימים פעיל' },
  { value: 'very_active', label: 'פעיל מאוד', desc: '6-7 ימים פעיל' },
  { value: 'extra_active', label: 'אתלטי', desc: 'עבודה פיזית כבדה' },
]

export default function Settings() {
  const profile = useStore(s => s.profile)
  const updateProfile = useStore(s => s.updateProfile)
  const resetAll = useStore(s => s.resetAll)

  const [form, setForm] = useState({ ...profile })
  const [saved, setSaved] = useState(false)
  const [showReset, setShowReset] = useState(false)

  const update = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const handleSave = () => {
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  // Preview calculations
  const bmr = calculateBMR(form.startWeight, form.height, form.age, form.gender)
  const tdee = calculateTDEE(bmr, form.activityLevel)
  const dailyCal = calculateDailyCalorieGoal(tdee, form.goalType, form.weeklyGoal)
  const macros = calculateMacros(dailyCal, form.goalType)

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-2xl mx-auto" dir="rtl">
      <h1 className="text-2xl font-bold text-white">הגדרות ⚙️</h1>

      {/* Personal info */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h2 className="text-white font-semibold mb-4">פרטים אישיים</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-400 text-xs mb-1 block">שם</label>
              <input
                type="text"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-500 text-sm"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block">גיל</label>
              <input
                type="number"
                value={form.age}
                onChange={e => update('age', +e.target.value)}
                className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block">מגדר</label>
            <div className="grid grid-cols-2 gap-2">
              {[{ value: 'male', label: 'זכר' }, { value: 'female', label: 'נקבה' }].map(g => (
                <button
                  key={g.value}
                  onClick={() => update('gender', g.value)}
                  className={`py-2 rounded-lg text-sm border transition-all ${
                    form.gender === g.value ? 'border-brand-500 bg-brand-600/20 text-brand-400' : 'border-dark-400 bg-dark-600 text-gray-400'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-400 text-xs mb-1 block">גובה (ס"מ)</label>
              <input
                type="number"
                value={form.height}
                onChange={e => update('height', +e.target.value)}
                className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-500 text-sm"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block">משקל נוכחי (ק"ג)</label>
              <input
                type="number"
                value={form.startWeight}
                onChange={e => update('startWeight', +e.target.value)}
                step="0.1"
                className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-500 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h2 className="text-white font-semibold mb-4">יעדים</h2>
        <div className="space-y-4">
          <div>
            <label className="text-gray-400 text-xs mb-2 block">מטרה</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'lose', label: 'ירידה' },
                { value: 'maintain', label: 'שמירה' },
                { value: 'gain', label: 'עלייה' },
              ].map(g => (
                <button
                  key={g.value}
                  onClick={() => update('goalType', g.value)}
                  className={`py-2 rounded-lg text-sm border transition-all ${
                    form.goalType === g.value ? 'border-brand-500 bg-brand-600/20 text-brand-400' : 'border-dark-400 bg-dark-600 text-gray-400'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {form.goalType !== 'maintain' && (
            <>
              <div>
                <label className="text-gray-400 text-xs mb-1 block">משקל יעד (ק"ג)</label>
                <input
                  type="number"
                  value={form.targetWeight}
                  onChange={e => update('targetWeight', +e.target.value)}
                  step="0.1"
                  className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-500 text-sm"
                />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-2 block">
                  קצב שבועי: {form.weeklyGoal} ק"ג
                </label>
                <input
                  type="range" min="0.25" max="1" step="0.25"
                  value={form.weeklyGoal}
                  onChange={e => update('weeklyGoal', +e.target.value)}
                  className="w-full accent-brand-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="text-gray-400 text-xs mb-1 block">יעד מים (כוסות/יום): {form.waterGoal}</label>
            <input
              type="range" min="4" max="16" step="1"
              value={form.waterGoal}
              onChange={e => update('waterGoal', +e.target.value)}
              className="w-full accent-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Activity level */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h2 className="text-white font-semibold mb-4">רמת פעילות</h2>
        <div className="space-y-2">
          {ACTIVITY_OPTIONS.map(a => (
            <button
              key={a.value}
              onClick={() => update('activityLevel', a.value)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                form.activityLevel === a.value
                  ? 'border-brand-500 bg-brand-600/20 text-brand-400'
                  : 'border-dark-400 bg-dark-600 text-gray-400 hover:border-dark-300'
              }`}
            >
              <div className="text-right">
                <p className="font-medium text-sm">{a.label}</p>
                <p className="text-xs opacity-70">{a.desc}</p>
              </div>
              {form.activityLevel === a.value && <span>✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Calculated goals preview */}
      <div className="bg-gradient-to-br from-brand-900/30 to-dark-700 rounded-2xl border border-brand-800/40 p-5">
        <h2 className="text-white font-semibold mb-4">יעדים מחושבים</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-dark-700/50 rounded-xl p-3 text-center">
            <p className="text-gray-400 text-xs">BMR</p>
            <p className="text-white font-bold text-lg">{Math.round(bmr)}</p>
            <p className="text-gray-500 text-xs">קל׳ בסיס</p>
          </div>
          <div className="bg-dark-700/50 rounded-xl p-3 text-center">
            <p className="text-gray-400 text-xs">TDEE</p>
            <p className="text-white font-bold text-lg">{tdee}</p>
            <p className="text-gray-500 text-xs">קל׳ כולל</p>
          </div>
          <div className="bg-dark-700/50 rounded-xl p-3 text-center col-span-2">
            <p className="text-gray-400 text-xs">יעד יומי</p>
            <p className="text-brand-400 font-bold text-2xl">{dailyCal}</p>
            <p className="text-gray-500 text-xs">קלוריות</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="text-center">
            <p className="text-blue-400 font-bold">{macros.protein}g</p>
            <p className="text-gray-500 text-xs">חלבון</p>
          </div>
          <div className="text-center">
            <p className="text-yellow-400 font-bold">{macros.carbs}g</p>
            <p className="text-gray-500 text-xs">פחמימות</p>
          </div>
          <div className="text-center">
            <p className="text-red-400 font-bold">{macros.fat}g</p>
            <p className="text-gray-500 text-xs">שומן</p>
          </div>
        </div>
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${
          saved
            ? 'bg-brand-700 text-brand-300'
            : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white'
        }`}
      >
        {saved ? '✓ הגדרות נשמרו!' : 'שמור הגדרות'}
      </button>

      {/* Danger zone */}
      <div className="bg-dark-700 rounded-2xl border border-red-900/40 p-5">
        <h2 className="text-red-400 font-semibold mb-3">אזור סכנה</h2>
        <p className="text-gray-400 text-sm mb-4">פעולה זו תמחק את כל הנתונים שלך ולא ניתן לשחזר.</p>
        {!showReset ? (
          <button
            onClick={() => setShowReset(true)}
            className="px-4 py-2 border border-red-800 text-red-400 rounded-xl text-sm hover:bg-red-900/20 transition-colors"
          >
            אפס את כל הנתונים
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={() => { resetAll(); window.location.reload() }}
              className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-sm font-medium transition-colors"
            >
              כן, מחק הכל
            </button>
            <button
              onClick={() => setShowReset(false)}
              className="flex-1 py-2 bg-dark-600 text-gray-300 rounded-xl text-sm transition-colors"
            >
              ביטול
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
