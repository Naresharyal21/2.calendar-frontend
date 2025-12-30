import React from 'react'
import { Route, Routes } from "react-router"
import Home from './Pages/Home'
import Dashboard from './components/Dashboard'




const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route element={<Dashboard />}>
                    <Route index element={<Home />} />



                </Route>











            </Routes>
        </>
    )
}

export default AppRoutes
