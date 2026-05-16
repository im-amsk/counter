import { useState } from 'react'
import './App.css'

function App() {

  // State variable
  // count is a number that starts at 0
  // setCount is how you change the count variable
  const [count, setCount] = useState(0)

  function increaseCount() {
    setCount(count +1)

  }
  function decreasecount(){
    setCount(count -1)
  }

  function resetCount(){
    setCount(0)
  }

  return (
    <>
        <h2>{count}</h2>
        <button onClick={increaseCount}>Click to increase</button>
          
        <button onClick={decreasecount}>Click to decrease</button>

        <button onClick={resetCount}>Click to reset</button>
    </>
  )
}

export default App
