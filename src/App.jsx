import React, { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";
import MovieList from "./components/MovieList";
import FilterControls from "./components/FilterControls";
import "./App.css";

function App() {
  // State اصلی
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("all");

  // Derived state
  const filteredMovies = movies.filter(movie => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  const totalMovies = movies.length;
  const watchedCount = movies.filter(m => m.watched).length;
  const unwatchedCount = movies.filter(m => !m.watched).length;

  // Event handlers
  const addMovie = (title, genre) => {
    const newMovie = {
      id: Date.now().toString(), // unique id
      title,
      genre,
      watched: false
    };
    setMovies([...movies, newMovie]);
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter(m => m.id !== id));
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map(m => m.id === id ? {...m, watched: !m.watched} : m)
    );
  };

  return (
    <div className="App">
      <h1>🎬 My Watchlist</h1>
      
      <AddMovieForm addMovie={addMovie} />

      <FilterControls filter={filter} setFilter={setFilter} />

      <MovieList 
        movies={filteredMovies} 
        toggleWatched={toggleWatched} 
        deleteMovie={deleteMovie} 
      />

      <div>
        <h2>Summary</h2>
        <p>Total: {totalMovies}</p>
        <p>Watched: {watchedCount}</p>
        <p>Unwatched: {unwatchedCount}</p>
      </div>

      {filteredMovies.length === 0 && <p>No movies found. Add one!</p>}
      {totalMovies > 0 && watchedCount === totalMovies && <p>🎉 You watched everything!</p>}
    </div>
  );
}

export default App;