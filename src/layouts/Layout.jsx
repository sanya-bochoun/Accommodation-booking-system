import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '@/components/navbar/Navbar'
import Logo from '@/components/navbar/Logo'

const Layout = () => {
  return (
    <div>
      <Navbar />
      <hr />
      <Outlet />
    </div>
  )
}

export default Layout
