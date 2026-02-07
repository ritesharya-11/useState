// import React, { useEffect } from 'react'
// import { useState } from 'react'

// const App = () => {
//   const [num2, setnum2] = useState(100)

//   const  [num, setNum] = useState(0)
//   useEffect(function(){
//     console.log('use effet is running');
    
//   })
//   return (
//     <div>
//       <h1> value of num{num}</h1>
//        <h2>value of num2 is{num2}</h2>
//       <button onMouseEnter={()=>{
//         setNum(num +2)
        
//       }}
//       onMouseLeave={()=>{
//         setnum2(num2+9)
//       }}
//       >click</button>
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'

const App = () => {

const [a, setA] = useState(0)
const [b, setB] = useState(0)
  function aChanging(){
    console.log('a value change hogi');
    
  }
  function bChanging(){
    console.log('b ki value change hogi');
    
  }

  return (
    <div>
      <h1> A is {a}</h1>
      <h1>B is {b}</h1>
      <button
      onClick={()=>{
        setA(setA+1)
        
      }}
      >Change A</button>
      <button
      onClick={()=>{
        setb(setB-1)
      }}
      >Change B </button>
    </div>
  )
}

export default App