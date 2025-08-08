import React from 'react';

export default function Filter({ selectedCategory, setSelectedCategory }) {
  const categories = ['All', 'Category 1', 'Category 2', 'Category 3'];

  return (
    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
      style={{ margin: '1rem', padding: '0.5rem' }}
    >
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}
