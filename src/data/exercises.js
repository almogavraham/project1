export const EXERCISE_DATABASE = [
  { id: 1, name: 'הליכה', category: 'קרדיו', metFactor: 3.5, icon: '🚶' },
  { id: 2, name: 'ריצה', category: 'קרדיו', metFactor: 9.8, icon: '🏃' },
  { id: 3, name: 'ריצה מהירה', category: 'קרדיו', metFactor: 13.5, icon: '🏃' },
  { id: 4, name: 'רכיבה על אופניים', category: 'קרדיו', metFactor: 8.0, icon: '🚴' },
  { id: 5, name: 'שחייה', category: 'קרדיו', metFactor: 9.0, icon: '🏊' },
  { id: 6, name: 'קפיצה בחבל', category: 'קרדיו', metFactor: 12.3, icon: '🎯' },
  { id: 7, name: 'אירובי', category: 'קרדיו', metFactor: 7.3, icon: '💃' },
  { id: 8, name: 'HIIT', category: 'קרדיו', metFactor: 12.0, icon: '⚡' },
  { id: 9, name: 'אליפטיקל', category: 'קרדיו', metFactor: 7.0, icon: '🔄' },
  { id: 10, name: 'חתירה', category: 'קרדיו', metFactor: 9.8, icon: '🚣' },
  { id: 11, name: 'אימון כוח', category: 'כוח', metFactor: 6.0, icon: '🏋️' },
  { id: 12, name: 'סקוואט', category: 'כוח', metFactor: 5.0, icon: '🏋️' },
  { id: 13, name: 'שכיבות סמיכה', category: 'כוח', metFactor: 4.8, icon: '💪' },
  { id: 14, name: 'מתח', category: 'כוח', metFactor: 4.5, icon: '💪' },
  { id: 15, name: 'כפיפות בטן', category: 'כוח', metFactor: 4.0, icon: '💪' },
  { id: 16, name: 'לאנג׳ס', category: 'כוח', metFactor: 4.5, icon: '🏋️' },
  { id: 17, name: 'דדליפט', category: 'כוח', metFactor: 5.5, icon: '🏋️' },
  { id: 18, name: 'יוגה', category: 'גמישות', metFactor: 3.0, icon: '🧘' },
  { id: 19, name: 'פילאטיס', category: 'גמישות', metFactor: 3.0, icon: '🧘' },
  { id: 20, name: 'פלאנק', category: 'כוח', metFactor: 4.0, icon: '💪' },
  { id: 21, name: 'טיפוס מדרגות', category: 'קרדיו', metFactor: 8.8, icon: '🪜' },
  { id: 22, name: 'ריקוד', category: 'קרדיו', metFactor: 6.0, icon: '💃' },
  { id: 23, name: 'כדורסל', category: 'ספורט קבוצתי', metFactor: 8.0, icon: '🏀' },
  { id: 24, name: 'כדורגל', category: 'ספורט קבוצתי', metFactor: 9.0, icon: '⚽' },
  { id: 25, name: 'טניס', category: 'ספורט קבוצתי', metFactor: 8.0, icon: '🎾' },
]

// Calories burned = MET × weight(kg) × time(hours)
export function calculateCaloriesBurned(exerciseId, durationMinutes, weightKg) {
  const exercise = EXERCISE_DATABASE.find(e => e.id === exerciseId)
  if (!exercise) return 0
  return Math.round(exercise.metFactor * weightKg * (durationMinutes / 60))
}

export function searchExercises(query) {
  if (!query || query.length < 1) return EXERCISE_DATABASE
  const q = query.toLowerCase()
  return EXERCISE_DATABASE.filter(e => e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q))
}

export const EXERCISE_CATEGORIES = ['קרדיו', 'כוח', 'גמישות', 'ספורט קבוצתי']
