import React from 'react'
import  styles from './Item.module.css'
function Items({item, bought, handleByButton}) 
{
  return (
    <li classNameName={`list-group-item ${styles.itemRow} ${bought &&'active'}`}>{item}
      <button classNameName={styles.Buy} onClick={handleByButton}>buy</button>
    </li>
    )
}
export default Items