import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])

  const formsubmiting = (e) => {
    e.preventDefault()
    if (!title.trim() || !details.trim()) {
      alert("Please fill both fields!")
      return
    }

    const copytask = [...task]
    copytask.push({ title, details })
    settask(copytask)
    settitle('')
    setdetails('')
  }

  // 🗑️ Delete note function using splice()
  const deleteNote = (index) => {
    const copytask = [...task]   // make a copy to avoid mutating state directly
    copytask.splice(index, 1)    // remove 1 element at the specified index
    settask(copytask)            // update state with the modified array
  }

  return (
    <div className='h-screen bg-black flex flex-col lg:flex-row'>
      
      {/* ----------- FORM SECTION ----------- */}
      <form 
        onSubmit={formsubmiting}  
        className='flex items-start gap-10 lg:w-1/2 p-10 ml-3 justify-between flex-col'
      >
        <h1 className='text-4xl text-white font-bold '>Add Notes</h1>
        <input  
          className='border w-full bg-white rounded px-3 mt-4 h-20 text-black text-center' 
          type="text" 
          placeholder='Enter note heading' 
          value={title}
          onChange={(e)=> settitle(e.target.value)}
        />
        <input  
          className='border w-full bg-white rounded mt-3 h-40 text-black text-center'
          type="text" 
          placeholder='Write details' 
          value={details}
          onChange={(e)=> setdetails(e.target.value)}
        />
        <button className='px-10 bg-white text-center mt-3 border rounded text-black h-10 w-full font-semibold hover:bg-gray-300'>
          Add Note
        </button>
      </form>

      {/* ----------- RIGHT SIDE DIV ----------- */}
      <div className='p-10 lg:w-1/2 bg-gray-900 justify-center h-screen overflow-y-auto'>
        <h1 className='text-white text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full text-white'>
          {task.map((elem, idx) => (
            <div 
              key={idx} 
              className="h-[200px] w-[180px] rounded bg-white p-4 relative shadow-md hover:shadow-xl transition"
            >
              <h3 className='text-black leading-tight font-bold text-xl overflow-auto'>{elem.title}</h3>
              <p className='mt-2 text-black font-mono text-sm overflow-auto'>{elem.details}</p>

              {/* 🗑️ Delete button */}
              <button 
                onClick={() => deleteNote(idx)}
                className='absolute top-2 right-2 text-red-600 hover:text-red-800 font-bold text-lg'
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default App
