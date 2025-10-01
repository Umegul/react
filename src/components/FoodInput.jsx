import React from 'react'
import styles from './FoodInput.module.css'
function FoodInput({handleOnKeyDown}) {
  return (
    <div>
        <input classNameName={styles.input} type='text'  placeholder='Enter food' onKeyDown={handleOnKeyDown}></input>
        {onchange}
    </div>
  )
}
export default FoodInput