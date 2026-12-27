
import { useState } from 'react';
import './App.css'

function App() {
  const [pass , setPass] = useState("");
  const sy = "!@#$%^&*()";
  const number = "0123456789";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


  function gen() {
      let charset = "";
    let newPassword = "";
    let co = sy + number + lower +upper

    for (let i = 0; i <=9; i++) {
     
         charset= co.charAt(Math.floor(Math.random() * co.length));
         newPassword +=charset

    }

    setPass(newPassword)

  }

      return (
      <>
        <h1>Genrator Password </h1>
            <p>{pass}</p>
        <button onClick={gen}> Genrate</button>

      </>
    )
}
  export default App
