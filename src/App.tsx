import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import Home from './pages/public/Home';
import Pricing from './pages/public/Pricing';
import { Contact, FAQ, Features, ToolsPublic } from './pages/public/SimplePublic';
import { ForgotPassword, Login, Register } from './pages/auth/Auth';
import Overview from './pages/dashboard/Overview';
import Tools from './pages/dashboard/Tools';
import Playground from './pages/dashboard/Playground';
import History from './pages/dashboard/History';
import Documents from './pages/dashboard/Documents';
import Usage from './pages/dashboard/Usage';
import Billing from './pages/dashboard/Billing';
import Settings from './pages/dashboard/Settings';
import AdminOverview from './pages/admin/AdminOverview';
import { AdminFeedback, AdminPlans, AdminReports, AdminSettings, AdminTools, AdminUsers } from './pages/admin/AdminTables';

export default function App(){return <Routes>
  <Route element={<PublicLayout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/features" element={<Features/>}/>
    <Route path="/tools" element={<ToolsPublic/>}/>
    <Route path="/pricing" element={<Pricing/>}/>
    <Route path="/faq" element={<FAQ/>}/>
    <Route path="/contact" element={<Contact/>}/>
  </Route>
  <Route path="/login" element={<Login/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route path="/forgot-password" element={<ForgotPassword/>}/>

  <Route element={<ProtectedRoute/>}>
    <Route element={<DashboardLayout/>}>
      <Route path="/dashboard" element={<Overview/>}/>
      <Route path="/dashboard/tools" element={<Tools/>}/>
      <Route path="/dashboard/tools/:id" element={<Tools/>}/>
      <Route path="/dashboard/playground" element={<Playground/>}/>
      <Route path="/dashboard/history" element={<History/>}/>
      <Route path="/dashboard/documents" element={<Documents/>}/>
      <Route path="/dashboard/usage" element={<Usage/>}/>
      <Route path="/dashboard/billing" element={<Billing/>}/>
      <Route path="/dashboard/settings" element={<Settings/>}/>
    </Route>
  </Route>

  <Route element={<ProtectedRoute admin/>}>
    <Route element={<DashboardLayout admin/>}>
      <Route path="/admin" element={<AdminOverview/>}/>
      <Route path="/admin/users" element={<AdminUsers/>}/>
      <Route path="/admin/tools" element={<AdminTools/>}/>
      <Route path="/admin/plans" element={<AdminPlans/>}/>
      <Route path="/admin/reports" element={<AdminReports/>}/>
      <Route path="/admin/feedback" element={<AdminFeedback/>}/>
      <Route path="/admin/settings" element={<AdminSettings/>}/>
    </Route>
  </Route>
  <Route path="*" element={<Navigate to="/"/>}/>
</Routes>}
