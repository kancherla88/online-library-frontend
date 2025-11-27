// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import { BrowserRouter } from "react-router-dom"
import MainNavBar from "./main/MainNavbar"
import StudentNavBar from "./student/StudentNavbar"
import AdminNavBar from "./admin/AdminNavBar"
function App() {
  

  return (
    
      <div>
       <BrowserRouter>
       {/* { <MainNavBar/> } */}
       {/* <StudentNavBar/> */}
       <AdminNavBar/>
       </BrowserRouter>
    </div>
  )
}

export default App
