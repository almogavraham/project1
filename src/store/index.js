import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  calculateBMR,
  calculateTDEE,
  calculateDailyCalorieGoal,
  calculateMacros,
  getTodayKey,
} from '../utils/calculations'

const DEFAULT_LOG = () => ({
  meals: [],
  exercises: [],
  water: 0,
  weight: null,
})

function recalcGoals(profile) {
  const bmr = calculateBMR(profile.startWeight, profile.height, profile.age, profile.gender)
  const tdee = calculateTDEE(bmr, profile.activityLevel)
  const dailyCalorieGoal = calculateDailyCalorieGoal(tdee, profile.goalType, profile.weeklyGoal)
  const macros = calculateMacros(dailyCalorieGoal, profile.goalType)
  return { bmr, tdee, dailyCalorieGoal, ...macros }
}

export const useStore = create(
  persist(
    (set, get) => ({
      profile: {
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
        bmr: 0,
        tdee: 0,
        dailyCalorieGoal: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        setupComplete: false,
        setupDate: null,
      },
      dailyLogs: {},

      completeSetup: (profileData) => {
        const goals = recalcGoals(profileData)
        set({
          profile: {
            ...profileData,
            ...goals,
            setupComplete: true,
            setupDate: new Date().toISOString(),
          },
        })
      },

      updateProfile: (updates) => {
        const current = get().profile
        const merged = { ...current, ...updates }
        const goals = recalcGoals(merged)
        set({ profile: { ...merged, ...goals } })
      },

      getLog: (date) => {
        const key = date || getTodayKey()
        return get().dailyLogs[key] || DEFAULT_LOG()
      },

      addMeal: (meal, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({
          dailyLogs: {
            ...logs,
            [key]: {
              ...log,
              meals: [...log.meals, { ...meal, id: Date.now() }],
            },
          },
        })
      },

      removeMeal: (mealId, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({
          dailyLogs: {
            ...logs,
            [key]: { ...log, meals: log.meals.filter(m => m.id !== mealId) },
          },
        })
      },

      addExercise: (exercise, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({
          dailyLogs: {
            ...logs,
            [key]: {
              ...log,
              exercises: [...log.exercises, { ...exercise, id: Date.now() }],
            },
          },
        })
      },

      removeExercise: (exerciseId, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({
          dailyLogs: {
            ...logs,
            [key]: { ...log, exercises: log.exercises.filter(e => e.id !== exerciseId) },
          },
        })
      },

      setWater: (amount, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({ dailyLogs: { ...logs, [key]: { ...log, water: Math.max(0, amount) } } })
      },

      addWater: (delta, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({ dailyLogs: { ...logs, [key]: { ...log, water: Math.max(0, (log.water || 0) + delta) } } })
      },

      logWeight: (weight, date) => {
        const key = date || getTodayKey()
        const logs = get().dailyLogs
        const log = logs[key] || DEFAULT_LOG()
        set({ dailyLogs: { ...logs, [key]: { ...log, weight } } })
        // Update currentWeight in profile to the most recent weight
        set(state => ({ profile: { ...state.profile, currentWeight: weight } }))
      },

      getStreak: () => {
        const logs = get().dailyLogs
        let streak = 0
        const today = new Date()
        for (let i = 0; i < 365; i++) {
          const d = new Date(today)
          d.setDate(d.getDate() - i)
          const key = d.toISOString().split('T')[0]
          const log = logs[key]
          if (log && log.meals.length > 0) {
            streak++
          } else if (i > 0) {
            break
          }
        }
        return streak
      },

      getTodayCalories: () => {
        const log = get().getLog()
        const consumed = log.meals.reduce((s, m) => s + (m.calories || 0), 0)
        const burned = log.exercises.reduce((s, e) => s + (e.caloriesBurned || 0), 0)
        return { consumed, burned, net: consumed - burned }
      },

      getTodayMacros: () => {
        const log = get().getLog()
        return log.meals.reduce(
          (acc, m) => ({
            protein: acc.protein + (m.protein || 0),
            carbs: acc.carbs + (m.carbs || 0),
            fat: acc.fat + (m.fat || 0),
          }),
          { protein: 0, carbs: 0, fat: 0 }
        )
      },

      resetAll: () => {
        set({
          profile: {
            name: '', age: 25, gender: 'male', height: 170,
            startWeight: 80, targetWeight: 70,
            activityLevel: 'moderate', goalType: 'lose', weeklyGoal: 0.5,
            waterGoal: 8, bmr: 0, tdee: 0, dailyCalorieGoal: 0,
            protein: 0, carbs: 0, fat: 0, setupComplete: false, setupDate: null,
          },
          dailyLogs: {},
        })
      },
    }),
    {
      name: 'weight-loss-app-storage',
    }
  )
)
