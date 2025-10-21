import React from 'react'

const Cart = ({ cart, removeFromCart }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2)

  return (
    <div style={{ flex: 1, border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? <p>No items in cart.</p> : (
        <ul>
          {cart.map(item => (
            <li key={item.id} style={{ marginBottom: '10px' }}>
              <strong>{item.name}</strong> x {item.qty} — ${item.price * item.qty}
              <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: '8px', background: '#dc3545', color: '#fff', border: 'none', padding: '2px 6px', cursor: 'pointer' }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <hr />
      <h3>Total: ${total}</h3>
    </div>
  )
}

export default Cart
