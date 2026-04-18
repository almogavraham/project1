import { useState } from 'react'
import { useStore } from '../store'
import { searchFoods, MEAL_TYPES } from '../data/foods'

function AddFoodModal({ mealType, onClose, onAdd }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [selected, setSelected] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [custom, setCustom] = useState(false)
  const [customData, setCustomData] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' })

  const handleSearch = (q) => {
    setQuery(q)
    setResults(q.length >= 2 ? searchFoods(q) : [])
    setSelected(null)
  }

  const handleSelect = (food) => {
    setSelected(food)
    setResults([])
    setQuery(food.name)
  }

  const handleAdd = () => {
    if (custom) {
      if (!customData.name || !customData.calories) return
      onAdd({
        name: customData.name,
        calories: +customData.calories * quantity,
        protein: +(customData.protein || 0) * quantity,
        carbs: +(customData.carbs || 0) * quantity,
        fat: +(customData.fat || 0) * quantity,
        mealType: mealType.id,
        mealTypeLabel: mealType.label,
      })
    } else if (selected) {
      onAdd({
        name: selected.name,
        calories: Math.round(selected.calories * quantity),
        protein: +(selected.protein * quantity).toFixed(1),
        carbs: +(selected.carbs * quantity).toFixed(1),
        fat: +(selected.fat * quantity).toFixed(1),
        mealType: mealType.id,
        mealTypeLabel: mealType.label,
      })
    }
  }

  const activeFood = custom ? customData : selected

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir="rtl">
      <div className="bg-dark-700 rounded-2xl border border-dark-400 w-full max-w-md shadow-2xl animate-slide-up">
        <div className="p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-white font-bold text-lg">הוסף מזון — {mealType.label} {mealType.icon}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
          </div>

          {/* Toggle custom */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setCustom(false)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${!custom ? 'bg-brand-600 text-white' : 'bg-dark-600 text-gray-400'}`}
            >
              חיפוש
            </button>
            <button
              onClick={() => setCustom(true)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${custom ? 'bg-brand-600 text-white' : 'bg-dark-600 text-gray-400'}`}
            >
              הכנסה ידנית
            </button>
          </div>

          {!custom ? (
            <>
              <input
                type="text"
                value={query}
                onChange={e => handleSearch(e.target.value)}
                placeholder="חפש מזון..."
                className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 mb-2"
                autoFocus
              />
              {results.length > 0 && (
                <div className="bg-dark-600 rounded-xl border border-dark-400 max-h-48 overflow-y-auto mb-3">
                  {results.map(food => (
                    <button
                      key={food.id}
                      onClick={() => handleSelect(food)}
                      className="w-full flex justify-between px-4 py-3 hover:bg-dark-500 transition-colors text-right border-b border-dark-500 last:border-0"
                    >
                      <div>
                        <p className="text-gray-200 text-sm">{food.name}</p>
                        <p className="text-gray-500 text-xs">ח: {food.protein}g | פ: {food.carbs}g | ש: {food.fat}g</p>
                      </div>
                      <span className="text-brand-400 font-medium">{food.calories} קל׳</span>
                    </button>
                  ))}
                </div>
              )}
              {selected && (
                <div className="bg-dark-600 rounded-xl p-4 border border-brand-800/40 mb-3">
                  <div className="flex justify-between items-start mb-3">
                    <p className="text-white font-medium">{selected.name}</p>
                    <span className="text-brand-400 font-bold">{Math.round(selected.calories * quantity)} קל׳</span>
                  </div>
                  <div className="flex gap-3 text-xs text-gray-400 mb-3">
                    <span>חלבון: {+(selected.protein * quantity).toFixed(1)}g</span>
                    <span>פחמימות: {+(selected.carbs * quantity).toFixed(1)}g</span>
                    <span>שומן: {+(selected.fat * quantity).toFixed(1)}g</span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs">כמות</label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={e => setQuantity(Math.max(0.25, +e.target.value))}
                      step="0.25" min="0.25"
                      className="w-full bg-dark-500 border border-dark-400 text-white rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-brand-500 text-sm"
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3 mb-3">
              <input
                type="text"
                value={customData.name}
                onChange={e => setCustomData(d => ({ ...d, name: e.target.value }))}
                placeholder="שם המזון *"
                className="w-full bg-dark-600 border border-dark-400 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-gray-400 text-xs">קלוריות *</label>
                  <input type="number" value={customData.calories} onChange={e => setCustomData(d => ({ ...d, calories: e.target.value }))}
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-brand-500 text-sm" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs">חלבון (g)</label>
                  <input type="number" value={customData.protein} onChange={e => setCustomData(d => ({ ...d, protein: e.target.value }))}
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-brand-500 text-sm" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs">פחמימות (g)</label>
                  <input type="number" value={customData.carbs} onChange={e => setCustomData(d => ({ ...d, carbs: e.target.value }))}
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-brand-500 text-sm" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs">שומן (g)</label>
                  <input type="number" value={customData.fat} onChange={e => setCustomData(d => ({ ...d, fat: e.target.value }))}
                    className="w-full bg-dark-600 border border-dark-400 text-white rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-brand-500 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-xs">כמות מנות</label>
                <input type="number" value={quantity} onChange={e => setQuantity(Math.max(0.25, +e.target.value))}
                  step="0.25" min="0.25"
                  className="w-full bg-dark-600 border border-dark-400 text-white rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-brand-500 text-sm" />
              </div>
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={!custom ? !selected : !customData.name || !customData.calories}
            className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            הוסף ✓
          </button>
        </div>
      </div>
    </div>
  )
}

export default function FoodTracker() {
  const profile = useStore(s => s.profile)
  const getLog = useStore(s => s.getLog)
  const addMeal = useStore(s => s.addMeal)
  const removeMeal = useStore(s => s.removeMeal)
  const getTodayCalories = useStore(s => s.getTodayCalories)
  const getTodayMacros = useStore(s => s.getTodayMacros)

  const [modal, setModal] = useState(null) // mealType object or null

  const todayLog = getLog()
  const { consumed, burned, net } = getTodayCalories()
  const macros = getTodayMacros()
  const remaining = Math.max(0, profile.dailyCalorieGoal - net)

  const handleAdd = (foodData) => {
    addMeal(foodData)
    setModal(null)
  }

  const getMealItems = (mealTypeId) =>
    todayLog.meals.filter(m => m.mealType === mealTypeId)

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-3xl mx-auto" dir="rtl">
      {modal && (
        <AddFoodModal
          mealType={modal}
          onClose={() => setModal(null)}
          onAdd={handleAdd}
        />
      )}

      <h1 className="text-2xl font-bold text-white">מעקב תזונה 🍽️</h1>

      {/* Daily summary */}
      <div className="bg-dark-700 rounded-2xl border border-dark-400 p-5">
        <h2 className="text-gray-400 text-sm mb-4">סיכום יומי</h2>
        <div className="grid grid-cols-4 gap-3 text-center">
          <div>
            <p className="text-2xl font-bold text-white">{consumed}</p>
            <p className="text-gray-500 text-xs">צרכתי</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-orange-400">-{burned}</p>
            <p className="text-gray-500 text-xs">שרפתי</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-400">{profile.dailyCalorieGoal}</p>
            <p className="text-gray-500 text-xs">יעד</p>
          </div>
          <div>
            <p className={`text-2xl font-bold ${remaining === 0 ? 'text-red-400' : 'text-brand-400'}`}>{remaining}</p>
            <p className="text-gray-500 text-xs">נותרו</p>
          </div>
        </div>
        <div className="mt-4 w-full bg-dark-500 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${net > profile.dailyCalorieGoal ? 'bg-red-500' : 'bg-gradient-to-l from-brand-400 to-brand-600'}`}
            style={{ width: `${Math.min(100, profile.dailyCalorieGoal > 0 ? (net / profile.dailyCalorieGoal) * 100 : 0)}%` }}
          />
        </div>

        {/* Macros summary */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: 'חלבון', val: macros.protein, goal: profile.protein, color: 'blue' },
            { label: 'פחמימות', val: macros.carbs, goal: profile.carbs, color: 'yellow' },
            { label: 'שומן', val: macros.fat, goal: profile.fat, color: 'red' },
          ].map(m => (
            <div key={m.label} className={`bg-${m.color}-900/20 border border-${m.color}-900/40 rounded-xl p-3 text-center`}>
              <p className={`text-${m.color}-400 font-bold`}>{Math.round(m.val)}g</p>
              <p className="text-gray-500 text-xs">{m.label} / {m.goal}g</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meal sections */}
      {MEAL_TYPES.map(mealType => {
        const items = getMealItems(mealType.id)
        const mealCal = items.reduce((s, m) => s + m.calories, 0)
        return (
          <div key={mealType.id} className="bg-dark-700 rounded-2xl border border-dark-400 overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-dark-500">
              <div className="flex items-center gap-2">
                <span className="text-xl">{mealType.icon}</span>
                <div>
                  <p className="text-white font-semibold">{mealType.label}</p>
                  <p className="text-gray-500 text-xs">{mealCal} קלוריות</p>
                </div>
              </div>
              <button
                onClick={() => setModal(mealType)}
                className="bg-brand-600/20 hover:bg-brand-600/40 border border-brand-700/50 text-brand-400 px-3 py-1.5 rounded-lg text-sm transition-colors"
              >
                + הוסף
              </button>
            </div>
            {items.length === 0 ? (
              <div className="p-4 text-center">
                <p className="text-gray-500 text-sm">לא נוספו פריטים</p>
              </div>
            ) : (
              <div className="divide-y divide-dark-500">
                {items.map(item => (
                  <div key={item.id} className="flex items-center justify-between px-4 py-3">
                    <div className="flex-1">
                      <p className="text-gray-200 text-sm">{item.name}</p>
                      <p className="text-gray-500 text-xs">
                        ח: {item.protein}g | פ: {item.carbs}g | ש: {item.fat}g
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-brand-400 font-medium">{item.calories} קל׳</span>
                      <button
                        onClick={() => removeMeal(item.id)}
                        className="text-gray-500 hover:text-red-400 transition-colors text-sm"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
