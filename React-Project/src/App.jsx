import { useState } from 'react'
import './App.css'
import './components/Products'
import Products from './components/Products'
import Counter from './components/Counter'
import useCounter from './hooks/useCounter'
import Student from './components/Student'
function App() {
 const [a, b]= useState(69)
 const {count, increment, decrement, reset} = useCounter(0,0,20)
  return (
    <>
    <div className='w-74 h-32 rounded-xl bg-red-600 p-3'>
     <h1 className='text-3xl font-bold underline text-cyan-950'>Namaste React Js</h1>
     <Products naam = "value"/>
     <h3>{a}</h3>
     <button onClick={() => b(a + 1)} className='px-3 py-1 bg-green-500 rounded-md'>Click</button>
     <br />
     </div>
     <Counter/>
     <br />
     <Student name= "Spongebob" age = {30} isStudent ={true}/>
     <br />
     <Student name = "Patrik" age = {42} isStudent = {false}/>
     <br />
     <Student/>
     <br />
     <h1>Custom Hook Counter</h1>
     <h2>Value of Count : {count}</h2>
     <button onClick={increment}>Add a value</button>
     <button onClick={decrement}>Remove a Value</button>
     <br />
     <button onClick={reset}>Reset the Value</button>
    </>
  )
}
export default App
