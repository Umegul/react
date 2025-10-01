import React, { useState  ,useEffect, useDeferredValue} from "react";
import useDocumentTitle from "./useDocumentTitle";


function CustomHooks() {
 const[count, setCount] =useState(0)
useDocumentTitle(count)
    return <div>
    <p>{count}</p>
    <button onClick={()=>setCount(count+1)}>increment</button>
    
    </div>;
}

export default CustomHooks;
