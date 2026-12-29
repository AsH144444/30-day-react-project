import { useState, useEffect } from 'react';
import './App.css'

const TIME_LIMIT = 15 // seconds per question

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

function App() {
  const [start, setStart] = useState(false)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(TIME_LIMIT)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    // no timer on the start screen or after the last question
    if (!start || index >= questions.length) return

    const id = setTimeout(() => {
      if (time <= 1) {
        next()
      } else {
        setTime(time - 1)
      }
    }, 1000)

    return () => clearTimeout(id)
  }, [start, index, time])

  function check(option) {
    if (selected !== null) return // only one answer per question
    setSelected(option)
    if (option === questions[index].answer) {
      setScore(score + 1)
    }
  }

  function next() {
    setIndex(index + 1)
    setTime(TIME_LIMIT)
    setSelected(null)
  }

  function reset() {
    setIndex(0)
    setScore(0)
    setTime(TIME_LIMIT)
    setSelected(null)
    setStart(false)
  }

  return (
    <>
      {start ?
        <div className="con">
          <h1>score is {score}</h1>
          {questions[index] ?
            <div className="container">
              <h2>Time left: {time}s</h2>
              <h3>{questions[index].question}</h3>
              {questions[index].options.map((option) => (
                <p key={option} onClick={() => check(option)}>{option}</p>
              ))}
              <button onClick={next}>next</button>
            </div>
            :
            <button onClick={reset}>reset</button>
          }
        </div>
        :
        <button onClick={() => setStart(true)}>start</button>
      }
    </>
  )
}

export default App