import React from 'react'
import announcement from '../../assets/output-onlinegiftools.gif'
export default function Board() {
  return (
    <>

      <div className='text-left'>
        <img src={announcement} className='w-1/5 inline' alt="" />
      </div>
      <h1 className='text-3xl font-extrabold mb-3 '>اهلا بيكم اعزائي الطلاب</h1>
      <p className='text-2xl text-green-900'>سوف يتم تدريس المحتوي العلمي عبر هذه المنصه </p>

      <div class="d-flex justify-content-end mb-3">
      </div>
<div class="d-flex justify-content-end mb-3">
</div>
<div class="d-flex justify-content-end mb-3">
</div>

<iframe
    src="https://mcourses.moodiy.club/h5p/embed.php?url=https%3A%2F%2Fmcourses.moodiy.club%2Fpluginfile.php%2F52%2Fmod_h5pactivity%2Fpackage%2F0%2Finteractive-1292825429562665357.h5p&amp;component=mod_h5pactivity"
    name="h5player"
    width="1124"
    height="694"
    allowfullscreen="allowfullscreen"
    class="h5p-player w-100 border-0"
   
    id="699f95f86d85e699f95f86d85f1-h5player"
></iframe><script src="https://mcourses.moodiy.club/h5p/h5plib/v127/joubel/core/js/h5p-resizer.js"></script>
</>
  )
}
