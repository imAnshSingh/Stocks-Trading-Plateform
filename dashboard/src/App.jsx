
import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from './components/Home'
import Summary from './components/Summary'
import Orders from './components/Orders'
import Holdings from './components/Holdings'
import Positions from './components/Positions'
import Funds from './components/Funds'
import AppComponent  from './components/AppComponent'

const ProtectedDashboardRoute = ({ children }) => {
  const getToken = () => {
    if (typeof window === 'undefined') return null;

    const localToken = localStorage.getItem('token');
    if (localToken) return localToken;

    const cookieToken = document.cookie
      .split('; ')
      .find((row) => row.startsWith('token='))
      ?.split('=')[1];

    return cookieToken || null;
  };

  const token = getToken();

  if (!token) {
    const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173';
    window.location.replace(`${frontendUrl}/login`);
    return null;
  }

  return children;
};

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedDashboardRoute>
          <Home />
        </ProtectedDashboardRoute>
      ),
      children: [
        { index: true, element: <Summary /> },
        { path: "orders", element: <Orders /> },
        { path: "holdings", element: <Holdings /> },
        { path: "positions", element: <Positions /> },
        { path: "funds", element: <Funds /> },
        { path: "apps", element: <AppComponent/> }
      ],
    },
  ])

  return <RouterProvider router={router} />
}

export default App
