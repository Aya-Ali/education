import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
    return (
        <div>

            <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" class="text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base ms-3 mt-3 text-sm p-2 focus:outline-none inline-flex sm:hidden">
                <span class="sr-only">Open sidebar</span>
                <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h10" />
                </svg>
            </button>

            <aside id="default-sidebar" class="fixed top-0 right-0 z-40 w-64 h-full transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
                <div class="h-full px-3 py-8 overflow-y-auto bg-neutral-primary-soft border-e border-default">
                    <ul class="space-y-2 font-medium">
                        <li>




                            <Link to='/'>
                                <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full   px-15 py-2 text-center  leading-5 w-full my-1 ">

                                    <p>الصفحه الرئسيه </p>


                                </button>
                            </Link>

                        </li>
                        <li>
                            <Link to="/Supervision"> <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">

                                <p> الاعداد والاشراف </p>


                            </button></Link>
                        </li>
                        <li>
                          <Link to="/Introduction">   <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">

                                <p>  المقدمه  </p>


                            </button></Link>
                        </li>
                        <li>
                       <Link to="/Instructions">       <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">


                                <p>  التعليمات  </p>


                            </button>
                            </Link>
                        </li>
                        <li>
                         <Link to="/Objectives">    <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">


                                <p>  الاهداف العامه  </p>


                            </button></Link> 
                        </li>
                        <li>
                            <Link to="/Educational">      <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">


                                <p> المحتوي التعليمي  </p>


                            </button></Link>
                        </li>
                        <li>
                       <Link to="/Board">           <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">


                                <p> لوحه الاعلانات </p>


                            </button>
                            </Link>
                        </li>
                        <li>
                           <Link to="/Project">       <button type="button" class="text-white bg-linear-to-r from-green-400 via-green-500 to-green-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-b-full rounded-r-full    px-15 py-2 text-center  leading-5 w-full my-1 ">


                                <p> تسليم المشروع </p>


                            </button>
                            </Link>
                        </li>
                    </ul>
                </div>
            </aside>



        </div>
    )
}
