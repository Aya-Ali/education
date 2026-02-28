import React from 'react'
import svg1 from '../../assets/fun-learning.f894e28e9191.svg'
import svg2 from '../../assets/k12-education.b2daece79e0f.svg'
// import svg3 from '../../assets/personalized-xp.b5451cbcbd28.svg'
import img from "../../assets/educator.png"
export default function Objectives() {
  return (
    <div>
      <h1 className='text-green-600 font-extrabold text-4xl text-center'>الاهداف العامة</h1>
      <h2 className='text-3xl font-bold text-red-600 mb-3'>عزيزي الطالب:</h2>
      <h3 className='font-bold text-blue-600 mb-3'>بعد الانتهاء من دراسة هذا المحتوى ينبغى أن يكون الطالب قادرًا على أن:</h3>



      <div className='flex items-center'>

        <div class="timeline">
          <div class="outer">
            <div class="card">
              <div class="info">
                <div className='flex items-center'>
                  <img src={svg2} className='w-1/6' alt="" />
                  <p>تشرح الأدوات الرقمية التى قد تحتاج إليها لعمل المشروع.
                  </p>
                </div>
              </div>
            </div>
            <div class="card">
              <div class="info ">
                <h3 class="title mb-3"> تتبادل الأدوار</h3>
                <div className='flex items-center'>
                  <img src={svg1} className='w-1/6' alt="" />

                  <p>في المشروع الجماعي خلال أحد منصات التعليمية. </p>
                </div>
              </div>
            </div>
            <div class="card">
              <div class="info ">
                <div className='flex items-center'>
                  {/* <img src={svg3} className='w-1/6' alt="" /> */}
                  <p className='mx-1.5'>تتمكن من فهم وإتقان مهارة إنتاج المشروع الرقمي والتفكير التحليلي.  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
        <img src={img} className='w-1/2' alt="" />
      </div>
    </div >
  )
}
