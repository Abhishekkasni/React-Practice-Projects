import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("white")
  

  return (
    <>
    <body className={color}>
      
    </body>
      <div className="text-4xl text-black text-center bg-amber-400 p-3 font-bold">BG Changer</div>
      <div className='bg-zinc-700 fixed bottom-10 p-2 left-1/2 -translate-x-1/2 flex justify-center rounded-2xl'>
        <button className='bg-red-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-red-600")}>Red</button>
        <button className='bg-blue-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-blue-600")}>blue</button>
        <button className='bg-green-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-green-600")}>Green</button>
        <button className='bg-purple-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-purple-600")}>Purple</button>
        <button className='bg-orange-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-orange-600")}>Orange</button>
        <button className='bg-pink-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-pink-600")}>Pink</button>
        <button className='bg-yellow-600 rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-yellow-600")}>Yellow</button>
        <button className='bg-black rounded-2xl m-2 p-2 text-white transition border-2 border-transparent hover:border-white' onClick={() => setColor("bg-black")}>Black</button>
        <button className='bg-white rounded-2xl m-2 p-2 transition border-2 border-transparent hover:border-black' onClick={() => setColor("bg-white")}>White</button>
        </div>
    </>
  )
}

export default App
