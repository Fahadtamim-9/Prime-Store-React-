import React, { useState, useEffect } from 'react'
import ProductList from './Productlist.jsx'
import Cart from './Cart.jsx'

const App = () => {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch('https://hplussport.com/api/products/order/price')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Error fetching products:', err))
  }, [])

  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id)
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      } else {
        return [...prevCart, { ...product, qty: 1 }]
      }
    })
  }

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center', background: '#222', color: '#fff', padding: '1rem' }}>
        PRIME-STORE
      </h1>
      <div style={{ display: 'flex', gap: '20px', padding: '1rem' }}>
        <ProductList products={products} addToCart={addToCart} />
        <Cart cart={cart} removeFromCart={removeFromCart} />
      </div>
    </div>
  )
}

export default App
