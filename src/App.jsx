import { useState } from 'react'
import ValentineGame from './Valintines'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ValentineGame />
    </>
  )
}

export default App
