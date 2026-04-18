import { useState } from 'react'
import { useStore } from '../store'
import { EXERCISE_DATABASE, searchExercises, calculateCaloriesBurned, EXERCISE_CATEGORIES } from '../data/exercises'

function AddExerciseModal({ onClose, onAdd, weight }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selected, setSelected] = useState(null)
  const [duration, setDuration] = useState(30)

  const filtered = searchExercises(query).filter(e =>
    !selectedCategory || e.category === selectedCategory
  )

  const calories = selected ? calculateCaloriesBurned(selected.id, duration, weight) : 0

  const handleAdd = () => {
    if (!selected) return
    onAdd({
      name: selected.name,
      icon: selected.icon,
      category: selected.category,
      duration,
      caloriesBurned: calories,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir="rtl">
      <div className="bg-dark-700 rounded-2xl border border-dark-400 w-full max-w-md shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-white font-bold text-lg">הוסף אימון 🏋️</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
          </div>

          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="חיפוש אימון..."
            className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 mb-3"
            autoFocus
          />

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap mb-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-3 py-1 rounded-lg text-xs transition-colors ${!selectedCategory ? 'bg-brand-600 text-white' : 'bg-dark-600 text-gray-400 border border-dark-400'}`}
            >
              הכל
            </button>
            {EXERCISE_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={`px-3 py-1 rounded-lg text-xs transition-colors ${selectedCategory === cat ? 'bg-brand-600 text-white' : 'bg-dark-600 text-gray-400 border border-dark-400'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Exercise list */}
          <div className="bg-dark-600 rounded-xl border border-dark-400 max-h-48 overflow-y-auto mb-4">
            {filtered.map(ex => (
              <button
                key={ex.id}
                onClick={() => setSelected(ex)}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-dark-500 transition-colors text-right border-b border-dark-500 last:border-0 ${
                  selected?.id === ex.id ? 'bg-brand-600/20' : ''
                }`}
              >
                <span className="text-xl">{ex.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${selected?.id === ex.id ? 'text-brand-400' : 'text-gray-200'}`}>
                    {ex.name}
                  </p>
                  <p className="text-gray-500 text-xs">{ex.category}</p>
                </div>
                {selected?.id === ex.id && <span className="text-brand-400">✓</span>}
              </button>
            ))}
          </div>

          {selected && (
            <div className="bg-dark-600 rounded-xl p-4 border border-orange-900/40 mb-4">
              <div className="flex justify-between items-center mb-3">
                <p className="text-white font-medium">{selected.icon} {selected.name}</p>
                <span className="text-orange-400 font-bold">-{calories} קל׳</span>
              </div>
              <div>
                <label className="text-gray-400 text-xs">משך (דקות): {duration}</label>
                <input
                  type="range"
                  min="5" max="180" step="5"
                  value={duration}
                  onChange={e => setDuration(+e.target.value)}
                  className="w-full accent-orange-500 mt-2"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>5 דק׳</span>
                  <span>180 דק׳</span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={!selected}
            className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            הוסף אימון ✓
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ExerciseTracker() {
  const profile = useStore(s => s.profile)
  const getLog = useStore(s => s.getLog)
  const addExercise = useStore(s => s.addExercise)
  const removeExercise = useStore(s => s.removeExercise)
  const [showModal, setShowModal] = useState(false)

  const todayLog = getLog()
  const totalBurned = todayLog.exercises.reduce((s, e) => s + e.caloriesBurned, 0)
  const totalMinutes = todayLog.exercises.reduce((s, e) => s + e.duration, 0)
  const currentWeight = todayLog.weight || profile.startWeight

  const handleAdd = (data) => {
    addExercise(data)
    setShowModal(false)
  }

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-2xl mx-auto" dir="rtl">
      {showModal && (
        <AddExerciseModal
          onClose={() => setShowModal(false)}
          onAdd={handleAdd}
          weight={currentWeight}
        />
      )}

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">מעקב אימונים 🏋️</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-xl font-medium text-sm transition-colors"
        >
          + הוסף אימון
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-orange-400">{totalBurned}</p>
          <p className="text-gray-500 text-xs">קל׳ נשרפו</p>
        </div>
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-400">{totalMinutes}</p>
          <p className="text-gray-500 text-xs">דקות פעילות</p>
        </div>
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-brand-400">{todayLog.exercises.length}</p>
          <p className="text-gray-500 text-xs">אימונים</p>
        </div>
      </div>

      {/* Activity ring */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <div className="flex justify-between items-center mb-3">
          <p className="text-white font-semibold">יעד אימון יומי</p>
          <p className="text-gray-400 text-sm">30 דק׳ מינימום</p>
        </div>
        <div className="w-full bg-dark-500 rounded-full h-4 overflow-hidden">
          <div
            className="h-4 rounded-full transition-all bg-gradient-to-l from-orange-400 to-orange-600"
            style={{ width: `${Math.min(100, (totalMinutes / 30) * 100)}%` }}
          />
        </div>
        <p className="text-sm mt-2 text-gray-400">
          {totalMinutes >= 30
            ? `🎉 יצאת מיעד! ${totalMinutes} דקות`
            : `${30 - totalMinutes} דקות נוספות ליעד`}
        </p>
      </div>

      {/* Exercise list */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 overflow-hidden">
        <div className="p-4 border-b border-dark-500">
          <h2 className="text-white font-semibold">אימונים היום</h2>
        </div>
        {todayLog.exercises.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-4xl mb-3">🏃</p>
            <p className="text-gray-400">לא נרשמו אימונים היום</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-4 text-orange-400 hover:underline text-sm"
            >
              התחל לעקוב אחרי האימון שלך
            </button>
          </div>
        ) : (
          <div className="divide-y divide-dark-500">
            {todayLog.exercises.map(ex => (
              <div key={ex.id} className="flex items-center gap-4 px-4 py-4">
                <div className="w-10 h-10 bg-orange-900/30 border border-orange-800/40 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {ex.icon || '🏃'}
                </div>
                <div className="flex-1">
                  <p className="text-gray-200 font-medium">{ex.name}</p>
                  <p className="text-gray-500 text-xs">{ex.category} • {ex.duration} דקות</p>
                </div>
                <div className="text-right">
                  <p className="text-orange-400 font-bold">-{ex.caloriesBurned}</p>
                  <p className="text-gray-500 text-xs">קל׳</p>
                </div>
                <button
                  onClick={() => removeExercise(ex.id)}
                  className="text-gray-500 hover:text-red-400 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick add popular */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h3 className="text-white font-semibold mb-3">אימונים פופולריים</h3>
        <div className="grid grid-cols-3 gap-2">
          {EXERCISE_DATABASE.slice(0, 6).map(ex => (
            <button
              key={ex.id}
              onClick={() => {
                addExercise({
                  name: ex.name,
                  icon: ex.icon,
                  category: ex.category,
                  duration: 30,
                  caloriesBurned: calculateCaloriesBurned(ex.id, 30, currentWeight),
                })
              }}
              className="bg-dark-600 hover:bg-dark-500 border border-dark-400 rounded-xl p-3 text-center transition-colors"
            >
              <p className="text-xl mb-1">{ex.icon}</p>
              <p className="text-gray-300 text-xs">{ex.name}</p>
              <p className="text-gray-500 text-xs">30 דק׳</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
