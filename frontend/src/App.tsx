import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Shop from './pages/Shop'
import ItemDetail from './pages/ItemDetail'
import Locations from './pages/Locations'
import Team from './pages/Team'
import Documents from './pages/Documents'
import Structure from './pages/Structure'
import Profile from './pages/Profile'
import Purchase from './pages/Purchase'
import Dashboard from './pages/Dashboard'
import Cart from './pages/Cart'
import Favorites from './pages/Favorites'
import Orders from './pages/Orders'
import Enrollments from './pages/Enrollments'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  return (
    <div className="app-root">
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<><Hero /><Home /></>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/team" element={<Team />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/structure" element={<Structure />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}