import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

export default function ProtectedRoute({ children, roles = [] }) {
  const token = useAuthStore((s) => s.token)
  const userRoles = useAuthStore((s) => s.roles)
  const location = useLocation()

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  if (roles.length > 0 && !roles.some((r) => userRoles.includes(r))) {
    return <Navigate to="/" replace />
  }
  return children
}