import React from 'react'
import ListItems from './ListItems';

function ErrorMessage({fooditems}) {
      
  {
    return (
    <div> 
{fooditems.length === 0 &&
   <h1>i  am still hungry</h1> 
}
   </div>
  )
}


}

export default ErrorMessage