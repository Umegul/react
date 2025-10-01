import React, { useState } from 'react'
function FormSubmit(e) {
    const [name , setname] = useState('')
    const handleSubmit=(e)=>{
        e.preventDefault();
        alert(`namewha`)
        setname('') }
  return (
    <div><form onSubmit={handleSubmit}>
        <input 
          type='text'
       value={name}
     placeholder='enter your name' 
     onChange={(e)=>{setname(e.target.value)}}  >
      
        </input>
        <button type='submit'>submit</button>
  </form>
 </div>
  )
}

export default FormSubmit