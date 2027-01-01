import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(+localStorage.getItem("count") || 0);

  useEffect(()=>{
          localStorage.setItem("count", count.toString())
  },[count])

  function incress
  (){
    setCount(count+ 1);
  }

  function reser(){
    setCount(0)
  }

  function dec(){
    setCount(count -1)
  }
  return (
    <>
        <div className="con">
          <h1>Counter</h1>
          <h1>{count}</h1>
          <div className="btn-con">
                    <button onClick={incress}>+</button>
          <button onClick={reser}>{<i class="fa-solid fa-rotate-left"></i>}</button>
          <button onClick={dec}>-</button>
          </div>
        </div>
    </>
  )
}

export default App
