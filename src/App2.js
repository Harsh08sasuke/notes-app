import React from 'react'

const App = () => {
  const submitHandler=(e)=>{
    e.preventDefault()
    console.log('form submitted')
  }
  
  return (
    <div className='h-screen lg:flex  bg-black text-white p-10'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start  p-10'>
        <div className='flex p-10  w-1/2 flex-col items-start gap-4'>
          <input type='text' placeholder='Enter notes Heading' className='px-5 py-2 w-full border-2 font-medium outline-none rounded'/>
        <textarea type='text' placeholder='write details' className=' h-30 px-5 py-2 w-full  border-2 outline-none font-medium  rounded' />
        <button className='bg-white text-black px-5 py-2 w-full outline-none font-medium   rounded'>Add Notes</button>
        </div>
        <img className='h-60' src='https://tse2.mm.bing.net/th/id/OIP.VLs81ZIYnYkEoBg7Q8v5pAHaF9?cb=defcache2&defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3'></img>
      </form>
      <div className=' lg:w-1/2 gap-5 border-l-2  p-10'>
      <h1 className='text-3xl font-bold'>Your Notes</h1>
      <div className='flex flex-wrap gap-5 mt-5  h-full overflow-auto'>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        </div>
      </div>
    </div>
  )
}

export default App