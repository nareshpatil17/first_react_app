import React, { useState } from 'react'

const Batching_Count = () => {

    console.log("app rendering...")

    let [count , setCount] = useState(0);
    console.log(count)

  return (
    <div>
      <h1>This Is Prev Count {count} </h1>
      <button onClick={()=>{
        setCount((prev)=> prev + 1);
        setCount((prev)=> prev + 1);
        setCount((prev)=> prev + 1);
    
      }}>Increment</button>
    </div>
  )
}

export default Batching_Count
