import React, { useState } from 'react';
import NavBar from './components/navbar';
import Filter from './components/filter';
import ProductList from './components/productlist';

const productsData = [
  { id: 1, name: 'Product A', price: 100, category: 'Category 1' },
  { id: 2, name: 'Product B', price: 200, category: 'Category 2' },
  { id: 3, name: 'Product C', price: 150, category: 'Category 1' },
  { id: 4, name: 'Product D', price: 250, category: 'Category 3' },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <NavBar />
      <Filter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
