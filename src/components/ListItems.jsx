import React, { useState } from 'react'
import Items from './Items'

function ListItems({fooditems}) {

  let [activeItems, setActiveItems]=useState([])
  const onBuyButton =(item , event)=>{
    let newItems = [ item]
    setActiveItems(newItems)
}
  return (
<ul classNameName="list-group">
{
fooditems.map(item =>
<Items key={item} 
item={item} 
bought={activeItems.includes(item)}
handleByButton={(event)=>onBuyButton(item, event)}
/>
)
}
</ul>
)
}
export default ListItems