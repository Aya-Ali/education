import React from 'react'
import img from '../../assets/student3.jpeg'
export default function Introduction() {
  return (<>
    <h1 className='text-green-600 font-extrabold text-4xl text-center'>المقدمة </h1>
    <div className='flex '>

      <div className='p-5 w-3/4'>
        <h2 className='text-3xl  my-5'>اهلا ومرحبا بكم طلاب وطالبات الصف الخامس الابتدائى </h2>
        <p className='text-2xl text-gray-600 my-5'>-	يهدف هذا البرنامج إلى دراسة أثر التفاعل بين نمط ملخصات الفيديو التفاعلي (تتابع الإبراز/ تتابع الملخص) ومستوى الانتباه ببيئة تعلم إلكترونية وأثره في تنمية مهارات إنتاج المشروع الرقمي والتفكير التحليلي لدي تلاميذ المدرسة الابتدائية.</p>
        <p className='text-2xl text-gray-600'>وذلك من خلال المحور الرابع مشروعي الرقمي لمنهج تكنولوجيا المعلومات والاتصالات للصف الخامس الابتدائى.</p>
      </div>
      <img src={img} className='w-80 h-80  rounded-full self-end' alt="" />



    </div>
  </>
  )
}
