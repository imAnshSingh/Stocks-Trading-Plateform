import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"

// Layout
import Layout from './landing_page/Layout'

// Pages
import HomePage from './landing_page/Home/HomePage'
import AboutPage from './landing_page/About/AboutPage'
import PricePage from './landing_page/Pricing/PricePage'
import ProductPage from './landing_page/Product/ProductPage'
import SupportPage from './landing_page/Support/SupportPage'
import Signup from './landing_page/Signup/Signup'
import DashboardPage from './landing_page/DashboardPage'
import ProtectedRoute from './landing_page/ProtectedRoute'
import PageNotFound from './landing_page/PageNotFound'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "about",
        element: <AboutPage />
      },
      {
        path: "pricing",
        element: <PricePage />
      },
      {
        path: "product",
        element: <ProductPage />
      },
      {
        path: "support",
        element: <SupportPage />
      },
      {
        path: "signup",
        element: <Signup initialMode="signup" />
      },
      {
        path: "login",
        element: <Signup initialMode="login" />
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        )
      },
      {
        path: "*",
        element: <PageNotFound />
      }
    ]
  }
])

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App 