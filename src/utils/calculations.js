// Mifflin-St Jeor BMR equation
export function calculateBMR(weight, height, age, gender) {
  const base = 10 * weight + 6.25 * height - 5 * age
  return gender === 'male' ? base + 5 : base - 161
}

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very_active: 1.725,
  extra_active: 1.9,
}

export function calculateTDEE(bmr, activityLevel) {
  return Math.round(bmr * (ACTIVITY_MULTIPLIERS[activityLevel] || 1.55))
}

export function calculateDailyCalorieGoal(tdee, goalType, weeklyGoal = 0.5) {
  const dailyDeficit = weeklyGoal * 1100 // ~7700 kcal per kg
  if (goalType === 'lose') return Math.max(1200, Math.round(tdee - dailyDeficit))
  if (goalType === 'gain') return Math.round(tdee + dailyDeficit)
  return tdee
}

export function calculateMacros(calories, goalType) {
  // Protein: 30%, Carbs: 40%, Fat: 30% for weight loss
  // Protein: 25%, Carbs: 50%, Fat: 25% for maintenance
  const proteinPct = goalType === 'lose' ? 0.30 : 0.25
  const carbsPct = goalType === 'lose' ? 0.40 : 0.50
  const fatPct = goalType === 'lose' ? 0.30 : 0.25
  return {
    protein: Math.round((calories * proteinPct) / 4),
    carbs: Math.round((calories * carbsPct) / 4),
    fat: Math.round((calories * fatPct) / 9),
  }
}

export function calculateBMI(weight, height) {
  const heightM = height / 100
  return +(weight / (heightM * heightM)).toFixed(1)
}

export function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'תת-משקל', color: '#3b82f6' }
  if (bmi < 25) return { label: 'משקל תקין', color: '#22c55e' }
  if (bmi < 30) return { label: 'עודף משקל', color: '#f59e0b' }
  return { label: 'השמנה', color: '#ef4444' }
}

export function calculateWeeklyLoss(startWeight, currentWeight, startDate) {
  const daysDiff = Math.max(1, Math.floor((new Date() - new Date(startDate)) / (1000 * 60 * 60 * 24)))
  const totalLoss = startWeight - currentWeight
  return +((totalLoss / daysDiff) * 7).toFixed(2)
}

export function getWeeksToGoal(currentWeight, targetWeight, weeklyRate) {
  if (weeklyRate <= 0) return null
  const diff = Math.abs(currentWeight - targetWeight)
  return Math.ceil(diff / weeklyRate)
}

export function getCaloriesBurnedPerMinute(exerciseName) {
  const rates = {
    'הליכה': 4,
    'ריצה': 10,
    'רכיבה על אופניים': 8,
    'שחייה': 9,
    'אימון כוח': 6,
    'יוגה': 3,
    'אירובי': 7,
    'קפיצה בחבל': 12,
    'ריצה מהירה': 14,
    'טיפוס מדרגות': 8,
  }
  return rates[exerciseName] || 5
}

export function formatDate(date) {
  const d = new Date(date)
  return d.toLocaleDateString('he-IL', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function getTodayKey() {
  return new Date().toISOString().split('T')[0]
}

export function getDateKey(date) {
  return new Date(date).toISOString().split('T')[0]
}

export function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })
}

export function getLast30Days() {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    return d.toISOString().split('T')[0]
  })
}
