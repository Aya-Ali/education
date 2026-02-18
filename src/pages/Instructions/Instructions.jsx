import React from 'react'
import img from '../../assets/instr.png'
import img3 from '../../assets/reading.png'
export default function Instructions() {
  return (
    <div>
      <h1 className='text-green-600 font-extrabold text-4xl text-center'>تعليمات البيئة </h1>
      <div className='flex items-center'>
        <div className='p-5 w-3/4'>
          <h2 className='text-3xl  my-5 font-bold text-red-500'>عزيزي الطالب/ عزيزتي الطالبة</h2>
          <h3 className='text-2xl mb-3'>حتى تتمكن من استخدام المنصة التعليمية ودراسة المحتوى يرجى الالتزام بالتعليمات التالية:</h3>
          <p className='text-2xl text-gray-900 my-5 flex items-center'>    <svg class="w-4 h-4 text-body me-1.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>	قراءة الأهداف التعليمية جيدًا، قبل مشاهدة الفيديوهات التفاعلية.</p>
          <p className='text-2xl text-gray-900 my-5 flex items-center'>    <svg class="w-4 h-4 text-body me-1.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>	دراسة محتوى الفيديو الأول ثم الانتقال إلى دراسة الفيديو التالي.</p>
          <p className='text-2xl text-gray-900 my-5 flex items-center'>    <svg class="w-4 h-4 text-body me-1.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>	حل الاسئلة التى تظهر اثناء مشاهدة الفيديو والتفاعل معها.</p>
          <p className='text-2xl text-gray-900 my-5 flex items-center'>    <svg class="w-4 h-4 text-body me-1.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>	مشاركة الأنشطة والمناقشة مع زملائك من خلال المنتدى.</p>
          <p className='text-2xl text-gray-900 my-5 flex items-center'>    <svg class="w-4 h-4 text-body me-1.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>	الالتزام بالسلوك الاجتماعى والأخلاقي، واحترام الخصوصية.</p>
        </div>
        <img src={img} className='shadow rounded-2xl w-1/4' alt="" />
      </div>
      <div className='text-3xl font-bold'>
        <img src={img3} className='w-1/12' alt="" />
        <p>عليك اتباع التعليمات والقواعد والشروط الخاصة بتنفيذ كل مهمة تعليمية من المهمات التابعة لكل درس من الدروس.</p>
        <p>إذا واجهتك أي مشكلة لا تتردد في سؤال واستفسار من معلمك.</p>
      </div>




    </div>
  )
}
