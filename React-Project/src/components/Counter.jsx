import React, { useState } from 'react'

function Counter() {
    const [counter, setCounter] = useState(0)
  return (
    <div>
      <h1>Counter: {counter}</h1>
      <br />
      <button onClick={() => {
        if (counter < 20) {
            setCounter(counter + 1);
        }
      }}>Increment</button>

      <button onClick={() => {
        if(counter > 0){
            setCounter(counter - 1)
        } 
      }}>Decrement</button>
    </div>
  )
}

export default Counter
