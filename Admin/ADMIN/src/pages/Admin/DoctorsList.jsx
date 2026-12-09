import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'

/**
 * DoctorsList Component
 * Displays a grid of registered doctors with their profile details and availability toggles.
 */
const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } = useContext(AdminContext)

  // Fetch doctors list when admin authentication token is available
  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll'>
      <h1 className='text-lg font-medium'>All Doctors</h1>

      {/* Doctors Grid Container */}
      <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
        {
          doctors && doctors.map((item, index) => (
            <div
              className='border border-indigo-200 rounded-xl max-w-56 overflow-hidden cursor-pointer group'
              key={item._id || index}
            >
              {/* Doctor Profile Picture */}
              <img
                className='bg-indigo-50 group-hover:bg-primary transition-all duration-500 w-full object-cover'
                src={item.image}
                alt={item.name}
              />

              {/* Doctor Details */}
              <div className='p-4'>
                <p className='text-neutral-800 text-lg font-medium'>{item.name}</p>
                <p className='text-zinc-600 text-sm'>{item.speciality}</p>

                {/* Availability Toggle Checkbox */}
                <div className='mt-2 flex items-center gap-1 text-sm'>
                  <input
                    id={`doctor-available-${item._id || index}`}
                    name={`available-${item._id || index}`}
                    type="checkbox"
                    checked={item.available}
                    onChange={() => changeAvailability(item._id)}
                    className='cursor-pointer'
                  />
                  <label htmlFor={`doctor-available-${item._id || index}`} className='cursor-pointer'>Available</label>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorsList
