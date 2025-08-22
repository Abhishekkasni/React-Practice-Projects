// import { useState } from 'react'
import Card from './components/card'
import './App.css'
import mrtester from "./assets/mrtester.jpg";
import mrdesigner from "./assets/mrdesigner.jpg"

function App() {
  

  return (
    <>
      <div className="text-5xl bg-white text-orange-400 text-shadow-amber-950 p-3.5 rounded-2xl">Tailwind Test</div>
      <Card name="Mr. Tester" job="Senior Tester" profileImage={mrtester}></Card>
      <Card name="Mr. Designer" job="Senior Designer" profileImage={mrdesigner}></Card>
    </>
  )
}

export default App
