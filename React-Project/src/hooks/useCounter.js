import React, { useState } from 'react'

function useCounter(intialValue = 0, min = 0, max = 20){
    const [count, setCount] = useState(intialValue)
    const increment = () => {
        if(count < max) setCount(count + 1)
    }
    const decrement = () => {
        if(count > min) setCount(count - 1)
    }
    const reset = () => {
        setCount(intialValue)
    }
  return {count, increment, decrement, reset}
}
export default useCounter
