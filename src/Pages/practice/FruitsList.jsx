import React from 'react'

function FruitsList() {
    let flowers = ['Rose', 'Jasmin', 'Sunflower', 'Lily'];
  return (
    <div>
     <ul>
         {flowers.map((flower) => (
            <li>{flower}</li>
         ) )} 
     </ul>
    </div>
  )
}

export default FruitsList
