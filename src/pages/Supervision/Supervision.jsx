import React from 'react'
import img1 from '../../assets/cairo.jpeg'
import img2 from '../../assets/cairo2.jpeg'
import img3 from '../../assets/sup.png'
export default function Supervision() {
  return (
    <div>

      <div className='flex justify-between items-center'>
        <img src={img1} className='w-[10%]' alt="" />
        <img src={img2} className='w-[10%]' alt="" />
      </div>
      <div className='text-center'>

        <h1 className='font-bold text-red-500 text-2xl p-5 w-3/4 mx-auto'>   التفاعل بين نمط ملخصات الفيديو التفاعلي <span className='text-green-700'>( تتابع الإبراز/ تتابع الملخص)</span> ومستوى الانتباه ببيئة تعلم إلكترونية وأثره في تنمية مهارات إنتاج المشروع الرقمي والتفكير التحليلي لدي تلاميذ المدرسة الابتدائية </h1>
        <h1 className='font-bold text-red-500  p-5 w-3/4 mx-auto'>The interaction between the style of interactive video summaries<span className='text-green-700'> (highlight sequence / summary sequence) </span> and the level of attention in an e-learning environment and its effect on the development of digital project production skills and analytical thinking For primary school students</h1>
        <p>خطة بحث مقدمة للتسجيل درجة الدكتوراة في التربية تخصص تكنولوجيا التعليم
          مقدمة من الباحثة
        </p>
        <button class="relative mt-5 inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-green rounded-base group bg-linear-to-br from-green-400 to-blue-600 group-hover:from-green-400 group-hover:to-blue-600 hover:text-white  focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800">
          <span class=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
            إعداد / ولاء احمد  عبدالسلام  احمد
          </span>
        </button>
        <br />
        <button type="button" class="text-success bg-neutral-primary border border-success hover:bg-success hover:text-white focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base px-8 py-2 focus:outline-none border-dashed my-5 text-3xl">إشراف</button>




        <div className=' flex justify-around items-center'>
          <div class="bg-neutral-primary-soft block w-1/3 border border-default rounded-base shadow-xs">

            <div class="p-2 pt-0 text-center">
              <span class="inline-flex items-center bg-brand-softer border border-brand-subtle text-fg-brand-strong  font-medium px-1.5 py-0.5 rounded-sm -translate-y-1/2">
                <svg class="w-3 h-3 me-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.122 17.645a7.185 7.185 0 0 1-2.656 2.495 7.06 7.06 0 0 1-3.52.853 6.617 6.617 0 0 1-3.306-.718 6.73 6.73 0 0 1-2.54-2.266c-2.672-4.57.287-8.846.887-9.668A4.448 4.448 0 0 0 8.07 6.31 4.49 4.49 0 0 0 7.997 4c1.284.965 6.43 3.258 5.525 10.631 1.496-1.136 2.7-3.046 2.846-6.216 1.43 1.061 3.985 5.462 1.754 9.23Z" /></svg>
                أ.د/إيناس السيد محمد ناسه
              </span>
              <a href="#">
                <h5 class="mt-3 mb-6  font-semibold tracking-tight text-heading">استاذ بقسم تكنولوجيا التعليم  <br /> كلية الدرسات العليا للتربية <br /> جامعه القاهرة</h5>
              </a>

            </div>
          </div>
          <div className='text-center w-1/4'>
            <img src={img3} className="w-3/4" alt="" />
            <br />
            <p>1447هـ - 2026م</p>
          </div>
          <div class="bg-neutral-primary-soft block w-1/3 border border-default rounded-base shadow-xs">

            <div class="p-2 pt-0 text-center">
              <span class="inline-flex items-center bg-brand-softer border border-brand-subtle text-fg-brand-strong  font-medium px-1.5 py-0.5 rounded-sm -translate-y-1/2">
                <svg class="w-3 h-3 me-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.122 17.645a7.185 7.185 0 0 1-2.656 2.495 7.06 7.06 0 0 1-3.52.853 6.617 6.617 0 0 1-3.306-.718 6.73 6.73 0 0 1-2.54-2.266c-2.672-4.57.287-8.846.887-9.668A4.448 4.448 0 0 0 8.07 6.31 4.49 4.49 0 0 0 7.997 4c1.284.965 6.43 3.258 5.525 10.631 1.496-1.136 2.7-3.046 2.846-6.216 1.43 1.061 3.985 5.462 1.754 9.23Z" /></svg>
                د/تسبيح أحمد فتحي حسن
              </span>
              <a href="#">
                <h5 class="mt-3 mb-6 font-semibold tracking-tight text-heading">مدرس بقسم تكنولوجيا التعليم  <br /> كلية الدرسات العليا للتربية <br /> جامعه القاهرة</h5>
              </a>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
