import React from 'react'
import styles from './PassingChild.module.css'
function PassingChild(props) {
  return (
    <div  classNameName={styles.container}>
{props.children}
    </div>
  )
}
export default PassingChild
