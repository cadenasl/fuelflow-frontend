import { useState } from 'react'

import DeliverySummary from './features/deliveries/DeliverySummary';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DeliverySummary deliveries={[]} />
    </>
  )
}

export default App
