
import React from "react";

function MovieList({ movies, toggleWatched, deleteMovie }) {
  return (
    <ul>
      {movies.map(movie => (
        <li key={movie.id}>
          <strong>{movie.title}</strong> ({movie.genre}) - 
          {movie.watched ? "Watched" : "Unwatched"}
          <button onClick={() => toggleWatched(movie.id)}>
            Toggle Watched
          </button>
          <button onClick={() => deleteMovie(movie.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;