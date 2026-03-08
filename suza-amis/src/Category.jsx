import React, { useState } from 'react';

const Category = () => {
  const [categories, setCategories] = useState([
    { id: 1, name: 'Science' },
    { id: 2, name: 'Arts' },
  ]);
  const [newCategory, setNewCategory] = useState('');

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    setCategories([
      ...categories,
      { id: Date.now(), name: newCategory }
    ]);
    setNewCategory('');
  };

  return (
    <div>
      <h1>Category Page</h1>
      <form onSubmit={handleAddCategory} style={{ marginBottom: 20 }}>
        <input
          type="text"
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          placeholder="Add new category"
        />
        <button type="submit">Add Category</button>
      </form>
      <table border="1" cellPadding="8" style={{ width: '100%', maxWidth: 500 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(cat => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Category;
