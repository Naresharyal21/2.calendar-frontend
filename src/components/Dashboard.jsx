import React from 'react'
import Navbar from '../Pages/Navbar'
import { Outlet } from 'react-router'

const Dashboard = () => {
  return (
    <>
     <div className="nabbar">
        <Navbar/>



        <div className="mycontent">
<Outlet/>

        </div>
        </div> 
    </>
  )
}

export default Dashboard
