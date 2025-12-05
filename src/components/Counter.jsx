import React from 'react'
import { useState } from 'react'

const Counter = (props) => {
    const incrementVal = props.size
    const [count,setCount] = useState(0)
    const handleClick = ()=>{
        setCount(count+incrementVal)
    }

  return (
    <div>
        <p>Count:{count}</p>
        <button onClick={handleClick}>Increment</button>
    </div>
  )
}

export default Counter