import React, { useEffect } from 'react'
import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'

const DoctorAppointment = () => {

  const { dtoken, appointments, getAppointments } = useContext(DoctorContext)
  const { dToken, appointments, getAppointments } = useContext(DoctorContext)
  useEffect(() => {
    getAppointments()
  }, [dtoken])
  if (dToken) {
    getAppointments()
  }
  return (
    <div>

    </div>
  )
}

export default DoctorAppointment
