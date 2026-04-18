export const FOOD_DATABASE = [
  // ארוחת בוקר
  { id: 1, name: 'שיבולת שועל (100g)', calories: 389, protein: 17, carbs: 66, fat: 7, category: 'דגנים' },
  { id: 2, name: 'ביצה (1 גדולה)', calories: 78, protein: 6, carbs: 0.6, fat: 5, category: 'חלבונים' },
  { id: 3, name: 'לחם מחיטה מלאה (פרוסה)', calories: 80, protein: 4, carbs: 15, fat: 1, category: 'דגנים' },
  { id: 4, name: 'גבינה לבנה 5% (100g)', calories: 86, protein: 8, carbs: 4, fat: 4, category: 'חלב' },
  { id: 5, name: 'יוגורט יווני 0% (200g)', calories: 120, protein: 20, carbs: 8, fat: 0.6, category: 'חלב' },
  { id: 6, name: 'בננה (1 בינונית)', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, category: 'פירות' },
  { id: 7, name: 'תפוח (1 בינוני)', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, category: 'פירות' },
  { id: 8, name: 'חלב רזה (200ml)', calories: 68, protein: 6.6, carbs: 9.6, fat: 0.4, category: 'חלב' },
  { id: 9, name: 'גרנולה (50g)', calories: 215, protein: 5, carbs: 33, fat: 8, category: 'דגנים' },
  { id: 10, name: 'אבוקדו (חצי)', calories: 120, protein: 1.5, carbs: 6, fat: 11, category: 'ירקות' },

  // צהריים
  { id: 11, name: 'חזה עוף (150g)', calories: 248, protein: 46, carbs: 0, fat: 5, category: 'חלבונים' },
  { id: 12, name: 'סלמון (150g)', calories: 280, protein: 39, carbs: 0, fat: 13, category: 'חלבונים' },
  { id: 13, name: 'אורז לבן מבושל (100g)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, category: 'דגנים' },
  { id: 14, name: 'אורז מחיטה מלאה (100g)', calories: 112, protein: 2.6, carbs: 24, fat: 0.9, category: 'דגנים' },
  { id: 15, name: 'ברוקולי (100g)', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, category: 'ירקות' },
  { id: 16, name: 'עגבנייה (1 בינונית)', calories: 22, protein: 1.1, carbs: 4.8, fat: 0.2, category: 'ירקות' },
  { id: 17, name: 'מלפפון (1 גדול)', calories: 16, protein: 0.7, carbs: 3.6, fat: 0.1, category: 'ירקות' },
  { id: 18, name: 'חסה (קערה)', calories: 15, protein: 1, carbs: 2.5, fat: 0.2, category: 'ירקות' },
  { id: 19, name: 'עדשים מבושלים (100g)', calories: 116, protein: 9, carbs: 20, fat: 0.4, category: 'קטניות' },
  { id: 20, name: 'חומוס ביתי (100g)', calories: 166, protein: 9, carbs: 14, fat: 9, category: 'קטניות' },
  { id: 21, name: 'פסטה מחיטה מלאה (100g)', calories: 124, protein: 5, carbs: 27, fat: 0.7, category: 'דגנים' },
  { id: 22, name: 'טונה בשמן (100g)', calories: 184, protein: 26, carbs: 0, fat: 8, category: 'חלבונים' },
  { id: 23, name: 'טונה במים (100g)', calories: 116, protein: 26, carbs: 0, fat: 1, category: 'חלבונים' },
  { id: 24, name: 'קוינואה מבושל (100g)', calories: 120, protein: 4, carbs: 21, fat: 2, category: 'דגנים' },

  // ערב
  { id: 25, name: 'בשר בקר רזה (150g)', calories: 250, protein: 40, carbs: 0, fat: 9, category: 'חלבונים' },
  { id: 26, name: 'הודו (150g)', calories: 165, protein: 38, carbs: 0, fat: 2, category: 'חלבונים' },
  { id: 27, name: 'טופו (100g)', calories: 76, protein: 8, carbs: 2, fat: 4, category: 'חלבונים' },
  { id: 28, name: 'גזר (1 גדול)', calories: 52, protein: 1.2, carbs: 12, fat: 0.3, category: 'ירקות' },
  { id: 29, name: 'בטטה (1 בינונית)', calories: 130, protein: 2.2, carbs: 30, fat: 0.1, category: 'ירקות' },
  { id: 30, name: 'שעועית שחורה (100g)', calories: 132, protein: 9, carbs: 24, fat: 0.5, category: 'קטניות' },

  // חטיפים
  { id: 31, name: 'שקדים (30g)', calories: 173, protein: 6, carbs: 6, fat: 15, category: 'אגוזים' },
  { id: 32, name: 'אגוזי מלך (30g)', calories: 196, protein: 4.6, carbs: 4, fat: 20, category: 'אגוזים' },
  { id: 33, name: 'גבינת קוטג׳ (100g)', calories: 98, protein: 11, carbs: 3, fat: 4, category: 'חלב' },
  { id: 34, name: 'פרוטאין שייק (1 מנה)', calories: 130, protein: 25, carbs: 5, fat: 2, category: 'תוספים' },
  { id: 35, name: 'תמר (1 יחידה)', calories: 20, protein: 0.2, carbs: 5.3, fat: 0, category: 'פירות' },
  { id: 36, name: 'הומוס (2 כפות)', calories: 70, protein: 3, carbs: 6, fat: 4, category: 'קטניות' },
  { id: 37, name: 'חטיף אורז (1 יחידה)', calories: 35, protein: 0.7, carbs: 7, fat: 0.3, category: 'דגנים' },
  { id: 38, name: 'תות שדה (100g)', calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, category: 'פירות' },
  { id: 39, name: 'ענבים (100g)', calories: 67, protein: 0.6, carbs: 17, fat: 0.4, category: 'פירות' },
  { id: 40, name: 'שוקולד מריר 70% (30g)', calories: 170, protein: 2, carbs: 13, fat: 12, category: 'ממתקים' },

  // שתייה
  { id: 41, name: 'קפה שחור', calories: 5, protein: 0.3, carbs: 0, fat: 0, category: 'שתייה' },
  { id: 42, name: 'קפה עם חלב (200ml)', calories: 50, protein: 3, carbs: 5, fat: 1.5, category: 'שתייה' },
  { id: 43, name: 'תה ירוק', calories: 2, protein: 0, carbs: 0.5, fat: 0, category: 'שתייה' },
  { id: 44, name: 'מיץ תפוזים טבעי (200ml)', calories: 88, protein: 1.4, carbs: 20, fat: 0.4, category: 'שתייה' },
  { id: 45, name: 'שייק ירקות ירוק', calories: 60, protein: 2, carbs: 10, fat: 0.5, category: 'שתייה' },
]

export const MEAL_TYPES = [
  { id: 'breakfast', label: 'ארוחת בוקר', icon: '🌅' },
  { id: 'lunch', label: 'ארוחת צהריים', icon: '☀️' },
  { id: 'dinner', label: 'ארוחת ערב', icon: '🌙' },
  { id: 'snack', label: 'חטיף', icon: '🍎' },
]

export function searchFoods(query) {
  if (!query || query.length < 2) return []
  const q = query.toLowerCase()
  return FOOD_DATABASE.filter(f => f.name.toLowerCase().includes(q)).slice(0, 10)
}
