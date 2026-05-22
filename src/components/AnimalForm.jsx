import React from 'react'
import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabaseClient'

function AnimalForm({addPet}) {
  const [formData, setFormData] = useState({
    name: "",
    species: "",
    description: "",
    age: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await addPet({
      ...formData,
      age: Number(formData.age)
    })

    setFormData({
      name: "",
      species: "",
      description: "",
      age: "",
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
      <input
       type="text"
       name='name'
       placeholder='name'
       value={formData.name}
       onChange={handleChange}
       />

        <input
       type="text"
       name='species'
       placeholder='species'
       value={formData.species}
       onChange={handleChange}
       />

        <input
       type="number"
       name='age'
       placeholder='Age'
       value={formData.age}
       onChange={handleChange}
       />

        <textarea
       type="text"
       name='description'
       placeholder='description'
       value={formData.description}
       onChange={handleChange}
       />
</div>
      
      
      
      <button type='submit'>Add Pet</button> 
    </form>
  )
}

export default AnimalForm