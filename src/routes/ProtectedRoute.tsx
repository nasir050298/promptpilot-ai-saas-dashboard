import { Navigate, Outlet } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
export default function ProtectedRoute({admin=false}:{admin?:boolean}){const user=useAppStore(s=>s.currentUser); if(!user) return <Navigate to="/login" replace/>; if(admin && user.role!=='admin') return <Navigate to="/dashboard" replace/>; return <Outlet/>}
