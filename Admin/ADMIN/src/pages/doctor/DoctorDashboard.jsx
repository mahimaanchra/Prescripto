import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { assets } from '../../assets/assets_admin/assets'
import { AppContext } from '../../context/AppContext'

const DoctorDashboard = () => {
  const { dToken, dashData, setDashData, getDashData, cancelAppointment, completeAppointment } = useContext(DoctorContext)
  const { currency, slotDateFormat } = useContext(AppContext)
  useEffect(() => {
    if (dToken) {
      getDashData()
    }
  }, [dToken])
  return dashData && (
    <div className='m-5'>
      <div className='flex flex-wrap gap-5'>

        <div className='flex items-center gap-4 bg-white p-4 min-w-52 rounded-xl border border-gray-100 shadow-sm hover:scale-105 transition-all cursor-pointer'>
          <img className='w-14' src={assets.earning_icon} alt="" />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{currency}{dashData.earnings}</p>
            <p className='text-gray-400 text-sm'>Earnings</p>
          </div>
        </div>

        <div className='flex items-center gap-4 bg-white p-4 min-w-52 rounded-xl border border-gray-100 shadow-sm hover:scale-105 transition-all cursor-pointer'>
          <img className='w-14' src={assets.appointments_icon} alt="" />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.appointments}</p>
            <p className='text-gray-400 text-sm'>Appointments</p>
          </div>
        </div>

        <div className='flex items-center gap-4 bg-white p-4 min-w-52 rounded-xl border border-gray-100 shadow-sm hover:scale-105 transition-all cursor-pointer'>
          <img className='w-14' src={assets.patients_icon} alt="" />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.patients}</p>
            <p className='text-gray-400 text-sm'>Patients</p>
          </div>
        </div>
      </div>
      <div className='bg-white rounded-xl border border-gray-200 mt-10 shadow-sm'>
        <div className='flex items-center gap-2.5 px-6 py-4 rounded-t-xl border-b bg-gray-50'>
          <img className='w-5' src={assets.list_icon} alt="" />
          <p className='font-semibold text-gray-700'>Latest Bookings</p>
        </div>

        {/* Bookings List */}
        <div className='pt-2 divide-y divide-gray-100'>
          {dashData.latestAppointments && dashData.latestAppointments.length > 0 ? (
            dashData.latestAppointments.map((item, index) => (
              <div className='flex items-center px-6 py-3 gap-3 hover:bg-gray-50 transition-all' key={item._id || index}>
                <img className='w-10 h-10 rounded-full object-cover bg-gray-100' src={item.userData.image} alt="" />
                <div className='flex-1 text-sm'>
                  <p className='text-gray-800 font-medium'>{item.userData.name}</p>
                  <p className='text-gray-500 text-xs'>
                    Booking on {slotDateFormat ? slotDateFormat(item.slotDate) : item.slotDate}
                  </p>
                </div>

                {
                  item.cancelled ?
                    <p className='text-red-400 text-xs font-medium'>Cancelled</p>
                    : item.isCompleted
                      ? <p className='text-green-500 text-xs font-medium'>Completed</p>
                      :
                      <div className='flex'>
                        <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
                        <img onClick={() => completeAppointment(item._id)} className='w-10 cursor-pointer' src={assets.tick_icon} alt="" />
                      </div>
                }
              </div>
            ))
          ) : (
            <p className='px-6 py-4 text-gray-400 text-sm text-center'>No recent bookings</p>
          )}
        </div>
      </div>
    </div>

  )
}

export default DoctorDashboard
