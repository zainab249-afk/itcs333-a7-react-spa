import React, { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/items')
      .then((res) => {
        if (!res.ok) throw new Error('fail');
        return res.json();
      })
      .then((data) => setItems(data))
      .catch(() => setError('Something went wrong'))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (newItem) => {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });
    const created = await res.json();
    setItems((prev) => [...prev, created]);
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Items</h1>
      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && (
        <>
          <AddItemForm onAdd={handleAdd} />
          <ItemList items={items} onSelect={setSelectedItem} />
          <ItemDetail item={selectedItem} />
        </>
      )}
    </div>
  );
}
