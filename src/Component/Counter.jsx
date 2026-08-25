import React, { useState } from 'react'

const Counter = () => {

    let [count, setcount] = useState(0)
  return (
    <div>
        <h1>Counter: {count}</h1>
        <button onClick={() => setcount(count + 1)}>Plus</button>
    </div>
  )
}

export default Counter