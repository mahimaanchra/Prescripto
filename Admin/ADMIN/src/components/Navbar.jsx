import React, { useContext } from 'react'
import { assets } from '../assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import { useNavigate } from 'react-router-dom'

/**
 * Navbar Component
 * Displays top navigation bar with Prescripto branding, active role badge, and session logout.
 */
const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext)
  const { dToken, setDToken } = useContext(DoctorContext)
  const navigate = useNavigate()

  // Handle portal logout by clearing auth tokens from context and browser storage
  const logout = () => {
    navigate('/')
    if (aToken) {
      setAToken('')
      localStorage.removeItem('aToken')
    }
    if (dToken) {
      setDToken('')
      localStorage.removeItem('dToken')
    }
  }

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      <div className='flex items-center gap-2 text-xs'>
        {/* Brand logo navigates to home */}
        <img 
          className='w-36 sm:w-40 cursor-pointer' 
          src={assets.admin_logo} 
          alt="Prescripto Logo" 
          onClick={() => navigate('/')} 
        />
        {/* Role badge indicating Admin or Doctor portal */}
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>
          {aToken ? 'Admin' : 'Doctor'}
        </p>
      </div>

      {/* Logout button */}
      <button 
        onClick={logout} 
        className='bg-primary text-white text-sm px-10 py-2 rounded-full cursor-pointer hover:bg-opacity-90 transition-all'
      >
        Logout
      </button>
    </div>
  )
}

export default Navbar
