import React from "react";
import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Content from "./Content";
import FavoriteList from "./FavoriteList";
import Header from "./Header";
import MovieDetails from "./MovieDetails";

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [movies, setMovies] = useState([]);
  const [movieTitle, setMovieTitle] = useState("");
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });
  const [apiKey, setApiKey] = useState(() => {
    const storedKey = localStorage.getItem("apiKey");
    return storedKey ? storedKey : "";
  });
  const [isApiKeyValid, setIsApiKeyValid] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [lastSearchTerm, setLastSearchTerm] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.find((m) => m.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((m) => m.imdbID !== movie.imdbID);
      } else {
        return [...prev, movie];
      }
    });
  };

  useEffect(() => {
    localStorage.setItem("apiKey", apiKey);
  }, [apiKey]);

  useEffect(() => {
    if (apiKey.trim().length >= 8) {
      const timer = setTimeout(
        () => validateApiKey(apiKey).then(setIsApiKeyValid),
        500
      );
      return () => clearTimeout(timer);
    }
  }, [apiKey]);

  const validateApiKey = async (key) => {
    try {
      const { data } = await axios.get(
        `https://www.omdbapi.com/?apikey=${key}&t=baka-and-test`
      );

      if (
        data.Response === "False" &&
        data.Error?.toLowerCase().includes("invalid api key")
      ) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  };

  const getMovie = async (page = 1, searchTerm = movieTitle) => {
    setLoading(true);
    setError(null);

    // If it's a new search, reset to page 1
    if (searchTerm !== lastSearchTerm) {
      setCurrentPage(1);
      page = 1;
    }

    try {
      const { data } = await axios.get(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${searchTerm}&page=${page}`
      );

      if (data.Response === "False") {
        setError(data.Error);
        setMovies([]);
        setTotalResults(0);
        setTotalPages(0);
        return;
      }

      // Get detailed info for each movie
      const movieDetails = await Promise.all(
        data.Search.map(async (movie) => {
          const { data: movieData } = await axios.get(
            `https://www.omdbapi.com/?apikey=${apiKey}&i=${movie.imdbID}&plot=short`
          );
          return movieData;
        })
      );

      // Filter duplicates
      const filtered = movieDetails.filter(
        (m, index, self) =>
          index ===
          self.findIndex((x) => x.Title === m.Title && x.Year === m.Year)
      );

      setMovies(filtered);
      setTotalResults(parseInt(data.totalResults));
      setTotalPages(Math.ceil(parseInt(data.totalResults) / 10));
      setCurrentPage(page);
      setLastSearchTerm(searchTerm);
      navigate("/");
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError("Please enter a valid API key before searching.");
      } else {
        setError(err.message);
      }
      setMovies([]);
      setTotalResults(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      getMovie(page, lastSearchTerm);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFavoritesToggle = () => {
    if (location.pathname === "/favorites") {
      navigate("/");
    } else {
      navigate("/favorites");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (!apiKey.trim() || isApiKeyValid !== true) {
        setError("Please enter a valid API key before searching.");
        setMovies([]);
      }
      if (movieTitle.trim() !== "") {
        getMovie();
      }
    }
  };
  const handleSearch = () => {
    if (!apiKey.trim() || isApiKeyValid !== true) {
      setError("Please enter a valid API key before searching");
      setMovies([]);
      return;
    }
    if (movieTitle.trim() !== "") {
      getMovie();
    }
  };

  const handleApiKeyChange = async (newKey) => {
    setApiKey(newKey);
    if (newKey.trim().length < 8) {
      setIsApiKeyValid(null);
      return;
    }
    const valid = await validateApiKey(newKey);
    setIsApiKeyValid(valid);
  };

  return (
    <>
      <Header
        movieTitle={movieTitle}
        setMovieTitle={setMovieTitle}
        getMovie={getMovie}
        loading={loading}
        location={location}
        handleFavoritesToggle={handleFavoritesToggle}
        handleKeyDown={handleKeyDown}
        apiKey={apiKey}
        setApiKey={setApiKey}
        handleApiKeyChange={handleApiKeyChange}
        isApiKeyValid={isApiKeyValid}
        handleSearch={handleSearch}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Content
              movies={movies}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              currentPage={currentPage}
              totalPages={totalPages}
              totalResults={totalResults}
              onPageChange={handlePageChange}
              searchTerm={lastSearchTerm}
              error={error}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <FavoriteList
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/movie/:imdbID"
          element={
            <MovieDetails
              movies={movies}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              apiKey={apiKey}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
