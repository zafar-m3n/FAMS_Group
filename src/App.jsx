import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'

const Products = lazy(() => import('@/pages/Products'))
const Product = lazy(() => import('@/pages/Product'))
const About = lazy(() => import('@/pages/About'))
const Suppliers = lazy(() => import('@/pages/Suppliers'))
const HowWeWork = lazy(() => import('@/pages/HowWeWork'))
const Quote = lazy(() => import('@/pages/Quote'))
const Terms = lazy(() => import('@/pages/Terms'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const page = (Page) => (
  <Suspense fallback={<div className="min-h-screen bg-harbour" />}>
    <Page />
  </Suspense>
)

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={page(Products)} />
        <Route path="products/:id" element={page(Product)} />
        <Route path="suppliers" element={page(Suppliers)} />
        <Route path="partners" element={<Navigate to="/suppliers" replace />} />
        <Route path="how-we-work" element={page(HowWeWork)} />
        <Route path="about" element={page(About)} />
        <Route path="quote" element={page(Quote)} />
        <Route path="terms" element={page(Terms)} />
        <Route path="*" element={page(NotFound)} />
      </Route>
    </Routes>
  )
}
