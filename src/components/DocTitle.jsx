import React from 'react'
import { useEffect,useState } from 'react'
import useDocumentTitle from './useDocumentTitle'

function DocTitle() {
  const[count , setCount]=useState(0)
useDocumentTitle(count)
  return (
    <div>
        
        <p>{count}</p>
    <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
  )
}

export default DocTitle