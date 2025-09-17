import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AuthLayout from './layout/AuthLayout'
import ProtectRoute from './layout/ProtectRoute'

import AdminPatiens from './pages/AdminPatients'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ConfirmAcount from './pages/ConfirmAcount'
import NewPassword from './pages/NewPassword'
import EditProfile from './pages/EditProfile'
import ChangePassword from './pages/ChangePassword'

import { AuthProvider } from './context/AuthProvider'
import { PatientsProvider } from './context/PatientsProvider'

function App() {

  console.log(import.meta.env.VITE_BACKEND_URL);
  console.log(import.meta.env.IMAGES_URL);

  return (
    <BrowserRouter>
      <AuthProvider>
        <PatientsProvider>
          <Routes>
            <Route path="/" element={<AuthLayout />} >
              <Route index element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route path="forgot-password/:token" element={<NewPassword />} />
              <Route path="confirm/:id" element={<ConfirmAcount />} />
            </ Route>

            <Route path='/admin' element={<ProtectRoute />}>
              <Route index element={<AdminPatiens />} />
              <Route path='profile' element={<EditProfile />} />
              <Route path='change-password' element={<ChangePassword />} />
            </Route>
          </Routes>
        </PatientsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
