import { createContext, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
// Context for managing Doctor authentication state and portal data
export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {
  // Base backend API URL
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000"

  // Doctor auth token initialized from persistent browser storage
  const [dToken, setDToken] = useState(localStorage.getItem('dToken') ? localStorage.getItem('dToken') : '')
  const [appointments, setAppointments] = useState([])

  const getAppointments = async () => {
    try {

      const { data } = await axios.get(backendUrl + '/api/doctor/appointments', { headers: { dToken } })
      if (data.success) {
        setAppointments(data.appointments.reverse())
        console.log(data.appointments.reverse())
        const reversedAppointments = [...data.appointments].reverse()
        setAppointments(reversedAppointments)
        console.log(reversedAppointments)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const completeAppointment = async (appointmentId) => {
    try {

      const { data } = await axios.post(backendUrl + '/api/doctor/complete-appointment', { appointmentId }, { headers: { dToken } })
      if (data.success) {
        toast.success(data.message)
        getAppointments()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const cancelAppointment = async (appointmentId) => {
    try {

      const { data } = await axios.post(backendUrl + '/api/doctor/cancel-appointment', { appointmentId }, { headers: { dToken } })
      if (data.success) {
        toast.success(data.message)
        getAppointments()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  // Context value exposed to doctor portal components
  const value = {
    dToken,
    setDToken,
    backendUrl,
    appointments,
    setAppointments,
    getAppointments,
    completeAppointment,
    cancelAppointment
  }

  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  )
}

export default DoctorContextProvider
