import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 
  
  return (
    <div>


    <h1>Hello World</h1> <br />
    <br />

    <input id='txtbox' type="text" placeholder='enter color name' />

    <button id='ctb'  onClick= {  () => {   
      var ans =  document.getElementById("txtbox").value
      var body = document.body
      var result = body.style.backgroundColor = ans



  }}>Change Theme ⚪</button>




<br />
<br />
<br />
<br />
<br />
<input id='inputbox' type="number" />
<br />



<div id="btdiv">


<button class = "allbt"
 onClick= {  () => { var inputValue= document.getElementById(`inputbox`).value  
 var newValue = ++inputValue
 document.getElementById(`inputbox`).value = newValue  
  }} > Add</button>



   <button  class = "allbt"
 onClick= {  () => { var inputValue= document.getElementById(`inputbox`).value  
 var newValue = --inputValue
 document.getElementById(`inputbox`).value = newValue  
  }} >Substract</button>



 <button   class = "allbt"
 onClick= {  () => { var inputValue= document.getElementById(`inputbox`).value  
 var newValue = inputValue =0
 document.getElementById(`inputbox`).value = newValue  
  }} >Reset</button>



</div>

     </div>

)
  
}

export default App
