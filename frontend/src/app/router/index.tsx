import { createBrowserRouter } from 'react-router-dom'
import LoginPage from '../../pages/Login/LoginPage'
import RegisterPage from '../../pages/Register/RegisterPage'
import CalendarPage from '../../pages/Calendar/CalendarPage'
import ProtectedRoute from './ProtectedRoute'
import TemplatesPage from '../../pages/Templates/TemplatesPage'
import CreateTemplatePage from '../../pages/Templates/CreateTemplatePage'
import EditTemplatePage from '../../pages/Templates/EditTemplatePage'

const router = createBrowserRouter([
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/app/calendar',
        element: <CalendarPage />,
      },
      {
        path: '/app/templates',
        element: <TemplatesPage />
      },
      {
        path: '/app/templates/new',
        element: <CreateTemplatePage />
      },
      {
        path: '/app/templates/:id/edit',
        element: <EditTemplatePage />
      },
    ],
  },
])

export default router