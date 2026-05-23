import React from 'react'
import AnimalCard from './AnimalCard';

function AnimalList({ pets, loading, handleDelete }) {

  if (loading) {
    return <p> Loading pets... </p>;
  }

  if (pets.length === 0) {
    return <p>No Pets Found.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Species</th>
          <th>Age</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {pets.map((pet) => (
          <AnimalCard
            handleDelete={handleDelete}
            key={pet.id}
            pet={pet}
          />
        ))}
      </tbody>

    </table>
  )
}

export default AnimalList