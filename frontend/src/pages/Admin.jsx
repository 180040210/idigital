import { useAuthStore } from '../store/auth'

export default function Admin() {
  const user = useAuthStore((s) => s.user)
  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold">Admin Area</h1>
      <p className="mt-2">Welcome {user?.userFirstName || user?.userName}</p>
    </div>
  )
}