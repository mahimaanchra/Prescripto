import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets_admin/assets'

/**
 * AllAppointments Component
 * Displays a tabular list of all patient appointments across doctors with cancellation controls.
 */
const AllAppointments = () => {
  const { aToken, appointments, cancelAppointment, getAllAppointments } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  // Load all appointments on component mount when authenticated
  useEffect(() => {
    if (aToken) {
      getAllAppointments()
    }
  }, [aToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>
        {/* Table Column Headers */}
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b bg-gray-50 text-gray-700 font-medium'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

        {/* Appointment Data Rows */}
        {appointments && appointments.length > 0 ? (
          appointments.map((item, index) => (
            <div
              key={item._id || index}
              className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50 transition-all'
            >
              {/* Row Index */}
              <p className='max-sm:hidden'>{index + 1}</p>

              {/* Patient Profile & Name */}
              <div className='flex items-center gap-2'>
                <img className='w-8 h-8 rounded-full object-cover' src={item.userData.image} alt="" />
                <p className='font-medium text-gray-800'>{item.userData.name}</p>
              </div>

              {/* Computed Patient Age */}
              <p className='max-sm:hidden'>{calculateAge ? calculateAge(item.userData.dob) : 'N/A'}</p>

              {/* Appointment Date and Time Slot */}
              <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>

              {/* Doctor Details */}
              <div className='flex items-center gap-2'>
                <img className='w-8 h-8 rounded-full bg-gray-200 object-cover' src={item.docData.image} alt="" />
                <p>{item.docData.name}</p>
              </div>

              {/* Payment Amount */}
              <p>{currency}{item.amount}</p>

              {/* Status / Cancellation Action */}
              {item.cancelled ? (
                <p className='text-red-400 text-xs font-medium'>Cancelled</p>
              ) : item.isCompleted ? (
                <p className='text-green-400 text-xs font-medium'>Completed</p>
              ) : (
                <img
                  onClick={() => cancelAppointment(item._id)}
                  className='w-10 cursor-pointer'
                  src={assets.cancel_icon}
                  alt="Cancel appointment"
                />
              )}
            </div>
          ))
        ) : (
          <div className='flex items-center justify-center h-48 text-gray-400'>
            <p>No appointments found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AllAppointments
