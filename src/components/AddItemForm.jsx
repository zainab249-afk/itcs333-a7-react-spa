import React, { useState } from 'react';
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), price: Number(price) || 0 });
    setName('');
    setPrice('');
  };
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="item-name">Name</label>
        <input id="item-name" type="text" placeholder="Item name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="item-price">Price</label>
        <input id="item-price" type="number" step="0.01" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
      </div>
      <button type="submit">Add</button>
    </form>
  );
}
