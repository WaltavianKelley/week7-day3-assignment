import React from 'react'

function AnimalCard({ pet, handleDelete }) {
    return (
        <tr>
            <td>{pet.id}</td>
            <td>{pet.name}</td>
            <td>{pet.species}</td>
            <td>{pet.age}</td>
            <td>{pet.description}</td>
            <button onClick={() => handleDelete(pet)}>
                Delete
            </button>
        </tr>
    )
}

export default AnimalCard