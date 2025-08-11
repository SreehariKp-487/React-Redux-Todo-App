import React from 'react'

function productlist({product}) {
    console.log(product);
    
  return (
    <div className='bg-white shadow-md rounded-sm text-center'>
        <img className='w-full h-40 object-cover' src="" alt="" />

        <h2 className='text-lg font-semibold'>{product.name}</h2>

        <p className='text-gray-800'>{product.price}</p>
    </div>
  )
}

export default productlist

{/* // <div className='h-screen bg-green-100'> */}

      {/* <Navbar/> */}
      
      {/* <div className='p-6'>
        <h1>Product List </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          
          {
            products.map((product) =>(
              <Productlist product={product}/>


            ))
          }
        </div>

      </div> */}

    {/* // </div> */}
