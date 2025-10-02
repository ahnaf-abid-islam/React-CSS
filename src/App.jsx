import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 style={{backgroundColor: 'skyBlue', color: 'green', width: '400px', textAlign: 'left', marginBottom: '20px', padding: '8px'}}>Hi</h1>
      <p style={{backgroundColor: 'pink', color: 'blue', width: '400px', textAlign: 'left', fontFamily: 'serif', fontSize: '20px', padding: '8px'}}>How are you</p>
      <hr /><hr />
    </>
  )
}

export default App
