import { useMeQuery } from "@/features/auth/authApi"

export function useAuth() {
  const { data: user, isLoading, isError } = useMeQuery()

  return {
    user: user ?? null,
    isAuthenticated: !!user,
    isAdmin: user?.role === "ADMIN",
    isLoading,
    isError,
  }
}
