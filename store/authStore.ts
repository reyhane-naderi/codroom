import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface User {
  id: string
  name: string
  email: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        // In a real app, this would call an API
        // For now, we'll simulate authentication
        if (email && password) {
          const user = {
            id: '1',
            name: 'کاربر تست',
            email,
          }
          set({ user, isAuthenticated: true })
          return true
        }
        return false
      },
      register: async (name, email, password) => {
        // In a real app, this would call an API
        if (name && email && password) {
          const user = {
            id: Date.now().toString(),
            name,
            email,
          }
          set({ user, isAuthenticated: true })
          return true
        }
        return false
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

