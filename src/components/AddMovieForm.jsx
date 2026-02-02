import React, { useState } from "react";

function AddMovieForm({ addMovie }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    addMovie(title, genre);
    setTitle("");
    setGenre("Action");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Movie title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option>Action</option>
        <option>Drama</option>
        <option>Comedy</option>
        <option>Horror</option>
      </select>
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;