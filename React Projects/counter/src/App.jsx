import { useState,useEffect } from 'react'
import './App.css'

function App() {
  let [counter,setCounter]=useState(0)
  let [counterValueColor, setCounterValueColor]=useState("red")
  useEffect(()=>{
    if(counter<=0)
    {
      counterValueColor="red";
      setCounterValueColor(counterValueColor);
    }
    else if(counter>0&&counter<=10){
      counterValueColor="orange";
      setCounterValueColor(counterValueColor);
  
    }
    else if(counter>10&&counter<50){
      counterValueColor="yellow";
      setCounterValueColor(counterValueColor);
    }
    else{
      counterValueColor="lightgreen";
      setCounterValueColor(counterValueColor);
    }
  },([counter])
)

  const upValue = () => {
    counter+=1;
    setCounter(counter);
    console.log("upValue ran",counter);
  }
  const downValue = () => {
    if(counter>0)
    counter-=1;
    setCounter(counter);
    console.log("downValue ran",counter);
  }

  return (
    <>
      <h1 style={{color: "#59C5DC"}}>React Counter</h1>
      <h2 style={{color:'#F6CDA7'}}>Counter value : <span style={{color:counterValueColor}}>{counter}</span></h2>
      <h3>Use the below button to change the counter value</h3>
      <button style={{marginRight:"5px"}} onClick={upValue}>⬆️</button>
      <button onClick={downValue}>⬇️</button>
    </>
  )
}

export default App
