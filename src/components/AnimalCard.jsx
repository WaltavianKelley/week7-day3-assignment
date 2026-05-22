import React from 'react'

function AnimalCard({ pet }) {
  return (
    <tr>
     <td>{pet.id}</td>
            <td>{pet.name}</td>
            <td>{pet.species}</td>
            <td>{pet.age}</td>
            <td>{pet.description}</td>            
          </tr>
  )
}

export default AnimalCard