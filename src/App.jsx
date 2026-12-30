
import { useState } from 'react'

function ComponentA() {
  return <h1>Hello from Component A</h1>
}

function ComponentB() {
  return <h1>Hello from Component B</h1>
}

function ComponentC() {
  return <h1>Hello from Component C</h1>
}

function App() {

  const [active, setActive] = useState('A')

  return (
    <div>

      <button onClick={() => setActive('A')}>
        Component A
      </button>

      <button onClick={() => setActive('B')}>
        Component B
      </button>

      <button onClick={() => setActive('C')}>
        Component C
      </button>

      <hr />

      {active === 'A' && <ComponentA />}
      {active === 'B' && <ComponentB />}
      {active === 'C' && <ComponentC />}

    </div>
  )
}

export default App
