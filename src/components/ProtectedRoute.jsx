
import { Navigate, Outlet } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/authContext'

function ProtectedRoute({ allowedRole }) {
  const { user, isAuthenticated } = useContext(AuthContext)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user?.role !== allowedRole) {
    const dashboard =
      user?.role === 'admin'
        ? '/admin/dashboard'
        : '/student/dashboard'

    return <Navigate to={dashboard} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
