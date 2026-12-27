
import { useState } from 'react'
import './App.css'

function App() {
  const sy = "!@#$%^&*()";
  const number = "0123456789";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const [inputdata, setInputdata] = useState("");
  const [checker, setChecker] = useState(0);

  function hdchanges(e) {
    const password = e.target.value;
    setInputdata(password);

    let greater = password.length >= 9;
    let hasNumber = false;
    let hasUpper = false;
    let hasLower = false;
    let hasSymbol = false;

    for (let cha of password) {
      if (number.includes(cha)) hasNumber = true;
      if (sy.includes(cha)) hasSymbol = true;
      if (upper.includes(cha)) hasUpper = true;
      if (lower.includes(cha)) hasLower = true;
    }

    // Calculate password strength
    let score = 0;

    if (greater) score++;
    if (hasNumber) score++;
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasSymbol) score++;

    setChecker(score);
  }

  const strength =
    checker === 0 ? "Enter password" :
    checker <= 2 ? "Weak" :
    checker === 3 ? "Medium" :
    checker === 4 ? "Strong" : "Very Strong";

  return (
    <>
      <input
        placeholder="Enter your password"
        value={inputdata}
        onChange={hdchanges}
      />

      <h2>Password Strength: {strength}</h2>

      <p>Strength score: {checker}/5</p>
    </>
  )
}

export default App
