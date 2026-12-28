
import { useState } from 'react';
import './App.css'

function App() {
  const [start,setStart]=useState(false)
  const [index,setIndex]=useState(0)
  const [score,setScore] =useState(0)
const questions = [
  {
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript"
  },
  {
    question: "Which method creates a new filtered array?",
    options: ["map()", "filter()", "forEach()", "push()"],
    answer: "filter()"
  },
  {
    question: "Which keyword declares a constant?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "Which symbol is used for strict equality?",
    options: ["=", "==", "===", "!="],
    answer: "==="
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["pop()", "push()", "shift()", "slice()"],
    answer: "push()"
  }
];
function setstart(){
  setStart(true)
}
function check(e){
  if(e === questions[index].answer){
  setScore(score+1)
  }
  
}
function reset(){
  setIndex(0)
  setStart(false)
}

function next(){
  setIndex(index+1)
}
  return (
    <>
      {start ? 

      <div className="con">
        <h1>score is ${score}</h1>
{questions[index] ?
<div className="container">
          <h9>{questions[index].question}</h9>
        {questions[index].options.map((e)=>{
          return <p onClick={()=>check(e)}>{e}</p>
        })}
        <button onClick={next}>next</button>
</div>
:
<button onClick={reset}>reset</button>
      
      
      }
       

        
      </div>
      :
      <button onClick={setstart}>start</button>
      }
    </>
  )
}

export default App
