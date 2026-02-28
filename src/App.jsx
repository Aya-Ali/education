import React,{useEffect} from 'react'
import Home from './pages/Home/Home.jsx'
import { initFlowbite } from 'flowbite'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Login from './pages/login/Login.jsx'
import Supervision from './pages/Supervision/Supervision.jsx'
import Introduction from './pages/Introduction/Introduction.jsx'
import Instructions from './pages/Instructions/Instructions.jsx'
import Objectives from './pages/Objectives/Objectives.jsx'
import Educational from './pages/Educational/Educational.jsx'
import Board from './pages/Board/Board.jsx'
import Project from './pages/Project/Project.jsx'
import VideoWithCheckpoints from './Component/Video/Video.jsx'
import Register from './pages/Register/Register.jsx'
import Auth from './Component/auth/auth.jsx'
export default function App() {

useEffect(()=>{
  initFlowbite()
},[])
  const Routes = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { path: "", element: <Home /> },
        { path: "login", element: <Login /> },
        { path: "reigster", element: <Register /> },
        { path: "Supervision", element: <Supervision /> },
        { path: "Introduction", element: <Introduction /> },
        { path: "Instructions", element: <Instructions /> },
        { path: "Objectives", element: <Objectives /> },
        { path: "Educational", element: <Educational /> },
        { path: "Board", element: <Board /> },
        { path: "Project", element: <Project /> },
      ]
    }
  ])
  return (
    <div className='container max-w-5/6 mr-auto shadow-2xl pb-3'>
      <RouterProvider router={Routes} />
      {/* <Auth/> */}
      {/* <VideoWithCheckpoints/> */}
    </div>
  )
}
