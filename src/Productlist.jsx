import React from 'react'

const ProductList = ({ products, addToCart }) => {
  return (
    <div style={{ flex: 2 }}>

      <h2>Products</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>


            <img src={product.image} alt={product.name} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />

            <h3 style={{ fontSize: '1rem' }}>{product.name}</h3>


            <p>${product.price}</p>


            <button onClick={() => addToCart(product)} style={{ background: '#28a745', color: '#fff',
               border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
              Add to Cart
            </button>


          </div>
        ))} 
      </div>
    </div>
  )
}

export default ProductList 