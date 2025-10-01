import React from 'react'
import { useContext } from "react";
import { counterContext } from "./Counter";

function Context() {
   const {count , setCount} =useContext(counterContext)
       return (
    <div>{count}
        <button  onClick={()=>setCount(count+1)}>increment</button>
        <button onClick={()=>{setCount(count-1)}}> decrement</button>
    </div>
  )
}

export default Context