import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'; 
import RegisterPage from './pages/register/index.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import LoginPage from './pages/login/index.tsx';
import TodosPage from './pages/todos/index.tsx';

const router = createBrowserRouter([
  {
    path: '/', 
    element: <App />
  }, 
  {
    path: '/register', 
    element: <RegisterPage />
  }, 
  {
    path: '/login', 
    element: <LoginPage />
  }, 
  {
    path: '/todos', 
    element: <TodosPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
