import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { CropDoctorPage } from './pages/CropDoctorPage'
import { HomePage } from './pages/HomePage'
import { MarketPage } from './pages/MarketPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PricesPage } from './pages/PricesPage'

// Kept apart from the router so tests can load the same routes in memory.
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/crop-doctor', element: <CropDoctorPage /> },
      { path: '/prices', element: <PricesPage /> },
      { path: '/market', element: <MarketPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
