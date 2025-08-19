import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      roles: [],
      login: (user, token) => {
        const roles = Array.isArray(user?.role)
          ? user.role.map((r) => r.roleName)
          : []
        set({ user, token, roles })
      },
      logout: () => set({ user: null, token: null, roles: [] }),
    }),
    { name: 'auth' }
  )
)