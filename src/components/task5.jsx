import React, { useState } from 'react'

function task5() {


const [products, setProducts]=useState([
  { id: 1, name: "Laptop", inStock: true },
  { id: 2, name: "Mouse", inStock: false },
  { id: 3, name: "Monitor", inStock: true }
]);

  return (
    <div className='bg-green-300 py-2 px-4 text-black font-semibold'>
      <h2>Product List</h2>
      <ul>{products.map((product)=>(
        <li> 
          {product.name} - {product.inStock ? "In Stock ✅" : "Out of Stock ❌"}
        </li>
      ))}
        </ul>
    </div>
  )
}

export default task5
