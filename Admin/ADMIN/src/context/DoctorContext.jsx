import { createContext, useState } from "react";

// Context for managing Doctor authentication state and portal data
export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {
  // Base backend API URL
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000"

  // Doctor auth token initialized from persistent browser storage
  const [dToken, setDToken] = useState(localStorage.getItem('dToken') ? localStorage.getItem('dToken') : '')

  // Context value exposed to doctor portal components
  const value = {
    dToken,
    setDToken,
    backendUrl
  }

  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  )
}

export default DoctorContextProvider
