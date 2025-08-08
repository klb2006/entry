import React from 'react';

export default function ProductList({ products }) {
  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', padding: '1rem' }}>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            borderRadius: '8px',
            width: '200px',
            textAlign: 'center',
          }}
        >
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
          <p>{product.category}</p>
        </div>
      ))}
    </div>
  );
}
