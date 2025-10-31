import React, { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { toast } from "react-toastify";
import "../App.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("Avengers");

   const API_URL = `https://www.omdbapi.com/?apikey=172fb406`;


  const searchMovies = async (title) => {
    try {
      const response = await axios.get(`${API_URL}&s=${title}`);
      if (response.data.Search) {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
        toast.warning("No movies found 😕");
      }
    } catch (error) {
      toast.error("Something went wrong while fetching!");
    }
  };

  useEffect(() => {
    searchMovies(searchTerm);
  }, []);

  return (
    <div className="home">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={searchMovies} />

      <div className="movie-container">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
        ) : (
          <h2>No movies found</h2>
        )}
      </div>
    </div>
  );
}

export default Home;
