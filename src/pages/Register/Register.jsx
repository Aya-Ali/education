import React, { useEffect } from 'react'
import img from '../../assets/ChatGPT Image Feb 4, 2026, 05_14_45 PM.png'
import { Link } from 'react-router-dom'
export default function Register() {
  async  function getData(){
        let x =    await    registerUser()
console.log(x);
    }
    useEffect(()=>{
getData()

    },[])
    return (
        <div dir='rtl' className='flex justify-around items-center'>

            <form class="w-1/3 ">
                <div>
                    <label for="website-admin" class="block mb-2.5 text-2xl font-bold text-heading">الاسم </label>
                    <div class="flex shadow-xs rounded-base">
                        <span class="inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-gray-700 border-e-0 rounded-s-base">
                            <svg class="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                        </span>
                        <input type="text" id="website-admin" class="rounded-s-0 block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-gray-700 text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body" />
                    </div>
                </div>
                <div>
                    <label for="website-admin" class="block mb-2.5 text-2xl font-bold text-heading">اللقب</label>
                    <div class="flex shadow-xs rounded-base">
                        <span class="inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-gray-700 border-e-0 rounded-s-base">
                            <svg class="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                        </span>
                        <input type="text" id="website-admin" class="rounded-s-0 block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-gray-700 text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body" />
                    </div>
                </div>
                <div>
                    <label for="website-admin" class="block mb-2.5 text-2xl font-bold text-heading">اسم المستخدم</label>
                    <div class="flex shadow-xs rounded-base">
                        <span class="inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-gray-700 border-e-0 rounded-s-base">
                            <svg class="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                        </span>
                        <input type="text" id="website-admin" class="rounded-s-0 block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-gray-700 text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body" />
                    </div>
                </div>

                <div className='mt-5'>
                    <label for="website-pass" class="block mb-2.5 text-2xl font-bold text-heading">كلمه المرور</label>
                    <div class="flex shadow-xs rounded-base">
                        <span class="inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-gray-700 border-e-0 rounded-s-base">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                <path d="M12 8v4"></path>
                                <path d="M12 16h.01"></path>
                            </svg>

                        </span>
                        <input type="password" id="website-pass" class="rounded-s-0 block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-gray-700 text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body" />
                    </div>
                </div>
                <button type="submit" class="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 border-green-800 bg-green-800 border my-4 cursor-pointer">تسجيل الدخول</button>
              <Link to="/login">  <button type="submit" class="w-full text-green-800 bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 border-green-800 border my-3 cursor-pointer">لدي حساب بالفعل</button></Link>
            </form>

            <img src={img} className='w-1/4' alt="" />
        </div>

    )
}
import axios from "axios";

const MOODLE_URL = "https://mcourses.moodiy.club/";
const ADMIN_TOKEN = "532047e91e41d858c3e747de58278170";

export const registerUser = async () => {
  const response = await axios.post(
    `${MOODLE_URL}/webservice/rest/server.php`,
    null,
    {
      params: {
        wstoken: ADMIN_TOKEN,
        wsfunction: "core_user_create_users",
        moodlewsrestformat: "json",
        "users[0][username]": "ayau",
        "users[0][password]": "Ayaali&12345",
        "users[0][firstname]": "ayass",
        "users[0][lastname]":"aliii",
        "users[0][email]": "ayaali2@gmail.com"
      }
    }
  );

  return response.data;
};