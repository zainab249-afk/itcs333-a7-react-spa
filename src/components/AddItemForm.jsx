import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), price: Number(cost) || 0 });
    setName('');
    setCost('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="item-cost">Cost</label>
        <input
          id="item-cost"
          type="number"
          step="0.01"
          placeholder="Cost"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />
      </div>
      <button type="submit">Add</button>
    </form>
  );
}