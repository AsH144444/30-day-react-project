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
       
         charset= sy.charAt(Math.floor(Math.random() * sy.length));
         newPassword +=charset
            
         charset= number.charAt(Math.floor(Math.random() * number.length));
         newPassword +=charset
            
         charset= lower.charAt(Math.floor(Math.random() * lower.length));
         newPassword +=charset
            
         charset= upper.charAt(Math.floor(Math.random() * upper.length));
         newPassword +=charset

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
