import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
   const [details, setDetails] = useState('')
   const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask=[...task];
    copyTask.push({title,details})
    setTask(copyTask)
    console.log(task);
    

    setTitle('')
    setDetails('')
  }

  return (
    <div className='min-h-screen flex flex-col lg:flex-row bg-black text-white p-5 lg:p-10'>

      {/* LEFT - FORM */}
      <form
        onSubmit={submitHandler}
        className='flex gap-4 flex-col w-full lg:w-1/2 p-5 lg:p-10'
      >

        <div className='flex w-full flex-col items-start gap-4'>
          <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>

          <input
            type='text'
            placeholder='Enter notes Heading'
            className='px-5 py-2 w-full border-2 font-medium outline-none rounded'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder='write details'
            className='h-32 px-5 py-2 w-full border-2 outline-none font-medium rounded'
             value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button
            className='bg-white text-black px-5 py-2 w-full font-medium rounded active:bg-black'
          >
            Add Notes
          </button>

        </div>

      </form>

      {/* RIGHT - NOTES */}
      <div className='w-full lg:w-1/2 border-t-2 lg:border-t-0 lg:border-l-2 p-5 lg:p-10'>

        <h1 className='text-3xl font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap gap-5 mt-5'>
          {task.map(function(elem,idx){
            return <div key={idx} className='h-52 w-40 rounded-2xl text-black bg-white ' >
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='text-sm overflow-auto font-medium'>{elem.details}</p>
            </div>

          })}
        </div>

      </div>

    </div>
  )
}

export default App
