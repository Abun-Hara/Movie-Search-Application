import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { format } from "date-fns";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const API_URL = `http://www.omdbapi.com/?apikey=172fb406`

 useEffect(() => {
  const fetchMovie = async () => {
    const res = await axios.get(`${API_URL}&i=${id}`);
    setMovie(res.data);
  };
  fetchMovie();
}, [API_URL, id]);


  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="movie-detail">
      <img src={movie.Poster} alt={movie.Title} />
      <div>
        <h1>{movie.Title}</h1>
        <p><strong>Released:</strong> {format(new Date(movie.Released), "MMMM dd, yyyy")}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
      </div>
    </div>
  );
}

export default MovieDetail;
