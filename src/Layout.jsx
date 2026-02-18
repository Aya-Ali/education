import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Component/Navbar/Navbar.jsx'
import Sidebar from './Component/sidebar/Sidebar.jsx'

export default function Layout() {
    return (
        <div >

            <Navbar />
            <Sidebar />
            <div className='p-4 '>
                <Outlet />
            </div>

        </div>
    )
}
