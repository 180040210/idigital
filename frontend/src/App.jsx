import { Link, Outlet, Route, Routes } from 'react-router-dom'
import { useAuthStore } from './store/auth'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Compare from './pages/Compare'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import Admin from './pages/Admin'

function Layout() {
  const { user, roles, logout } = useAuthStore()
  return (
    <div>
      <header className="border-b">
        <div className="max-w-6xl mx-auto p-3 flex items-center gap-4 justify-between">
          <nav className="flex items-center gap-3">
            <Link to="/" className="font-semibold">Review App</Link>
            <Link to="/products">Products</Link>
            <Link to="/products/compare">Compare</Link>
            {roles.includes('Admin') && <Link to="/admin">Admin</Link>}
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="text-sm text-gray-600">Hi, {user.userFirstName || user.userName}</span>
                <button onClick={logout} className="text-sm underline">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm">Login</Link>
                <Link to="/register" className="text-sm">Register</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>        
        <Route index element={<Products />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:productId" element={<ProductDetail />} />
        <Route path="products/compare" element={<Compare />} />

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route
          path="admin"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  )
}
