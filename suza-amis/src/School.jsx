import React, { useState } from 'react';

const School = () => {
  const [schools, setSchools] = useState([
    { id: 1, name: 'Greenwood High', address: '123 Main St' },
    { id: 2, name: 'Sunrise Academy', address: '456 Oak Ave' },
  ]);
  const [newSchool, setNewSchool] = useState({ name: '', address: '' });

  const handleAddSchool = (e) => {
    e.preventDefault();
    if (!newSchool.name.trim() || !newSchool.address.trim()) return;
    setSchools([
      ...schools,
      { id: Date.now(), ...newSchool }
    ]);
    setNewSchool({ name: '', address: '' });
  };

  return (
    <div>
      <h1>School Page</h1>
      <form onSubmit={handleAddSchool} style={{ marginBottom: 20 }}>
        <input
          type="text"
          value={newSchool.name}
          onChange={e => setNewSchool({ ...newSchool, name: e.target.value })}
          placeholder="School name"
        />
        <input
          type="text"
          value={newSchool.address}
          onChange={e => setNewSchool({ ...newSchool, address: e.target.value })}
          placeholder="Address"
        />
        <button type="submit">Add School</button>
      </form>
      <table border="1" cellPadding="8" style={{ width: '100%', maxWidth: 700 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {schools.map(school => (
            <tr key={school.id}>
              <td>{school.id}</td>
              <td>{school.name}</td>
              <td>{school.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default School;
