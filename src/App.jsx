import { useState, useEffect } from 'react'
import Navbar from "./components/Navbar";
import AnimalForm from "./components/AnimalForm"
import AnimalList from './components/AnimalList';
import { Route, Routes } from 'react-router-dom';
import { supabase } from './utils/supabaseClient';

function App() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(false)
  async function fetchPets() {
    setLoading(true);

    const { data, error } = await supabase
      .from("Pets")
      .select("*")

    if (error) {
      console.error("Error fetching Movies", error.message)
    } else {
      setPets(data)
    }
    setLoading(false);
  }

  async function addPet(newPet) {
    const { error } = await supabase
      .from("Pets")
      .insert([newPet]);

    if (error) {
      console.error("error adding pet")
      return;
    }
    fetchPets();
  }

  useEffect(() => {
    fetchPets();
  }, []);

  async function handleDelete(pet) {
   const { error } = await supabase
   .from("Pets")
   .delete()
   .eq("id", pet.id);

   if (error) {
    console.error(error.message);
    return;
   }

   fetchPets();
  }

  return (
    <>

      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <AnimalList
              pets={pets}
              loading={loading}
              handleDelete={handleDelete}
            />} />
        <Route
          path="/add"
          element={
            <AnimalForm
              addPet={addPet}
            />} />
      </Routes>
    </>
  )
}

export default App
