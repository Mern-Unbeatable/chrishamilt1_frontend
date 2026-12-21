import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/auth/AuthProvider'
import { resolvePostAuthPath } from '@/auth/postAuthRedirect'

export default function GuestGuard() {
  const { session } = useAuth()

  if (!session) {
    return <Outlet />
  }

  return <Navigate to={resolvePostAuthPath(session)} replace />
}
