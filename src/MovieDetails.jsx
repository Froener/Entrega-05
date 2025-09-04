import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useTheme } from "./useTheme";
import { FaRegHeart, FaHeart, FaArrowLeft } from "react-icons/fa";

const MovieDetails = ({ movies, favorites, toggleFavorite, apiKey }) => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const { colors } = useTheme();

  const initialMovie = movies.find((m) => m.imdbID === imdbID);
  const [movie, setMovie] = useState(initialMovie || null);
  const [loading, setLoading] = useState(!initialMovie);

  useEffect(() => {
    if (!movie) {
      (async () => {
        setLoading(true);
        const { data } = await axios.get(
          `https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`
        );
        setMovie(data);
        setLoading(false);
      })();
    }
  }, [imdbID, movie, apiKey]);

  if (loading) {
    return (
      <div
        className="flex justify-center mt-10 text-lg"
        style={{ color: colors.primaryText }}>
        Loading…
      </div>
    );
  }

  if (!movie) {
    return (
      <div
        className="flex justify-center mt-10 text-lg"
        style={{ color: colors.primaryText }}>
        Movie not found.
      </div>
    );
  }

  const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);

  return (
    <main
      className="min-h-[calc(100vh-80px)] px-4 py-8 flex justify-center"
      style={{ backgroundColor: colors.mainBg }}>
      <div
        className="max-w-6xl w-full rounded-2xl shadow-lg p-6"
        style={{
          backgroundColor: colors.cardBg,
          borderColor: colors.cardBorder,
          color: colors.primaryText,
        }}>
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-medium hover:opacity-80"
          style={{ color: colors.primaryText }}>
          <FaArrowLeft /> Back
        </button>

        {/* Poster + Basic Info */}
        <div className="flex flex-col md:flex-row gap-8">
          {movie.Poster !== "N/A" && (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full max-w-xs aspect-[2/3] object-cover mx-auto md:mx-0 rounded-xl shadow-md"
            />
          )}

          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
            <p
              className="text-sm mb-4 italic"
              style={{ color: colors.secondaryText }}>
              {movie.Year} • {movie.Runtime} • {movie.Genre} • {movie.Rated}
            </p>

            <p className="mb-6 leading-relaxed">{movie.Plot}</p>

            {/* Ratings */}
            {/* Ratings */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Ratings</h3>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  {movie.Ratings.map((r, idx) => {
                    // Map full names to shorter names
                    let source = r.Source;
                    if (source === "Internet Movie Database") source = "IMDb";
                    return (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full shadow-sm"
                        style={{ backgroundColor: colors.mainBg }}>
                        <strong>{source}:</strong> {r.Value}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add/Remove Favorite */}
            <button
              onClick={() => toggleFavorite(movie)}
              className="mt-2 px-5 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-transform hover:scale-105"
              style={{
                backgroundColor: colors.buttonBg,
                color: colors.primaryText,
              }}>
              {isFavorite ? <FaHeart color="#e31b23" /> : <FaRegHeart />}
              {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>

        {/* Extended Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm leading-snug">
          <p>
            <strong>Director:</strong> {movie.Director}
          </p>
          <p>
            <strong>Writers:</strong> {movie.Writer}
          </p>
          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>
          <p>
            <strong>Language:</strong> {movie.Language}
          </p>
          <p>
            <strong>Country:</strong> {movie.Country}
          </p>
          <p>
            <strong>Awards:</strong> {movie.Awards}
          </p>
          <p>
            <strong>Box Office:</strong> {movie.BoxOffice}
          </p>
          <p>
            <strong>IMDb Votes:</strong> {movie.imdbVotes}
          </p>
          {movie.Website && movie.Website !== "N/A" && (
            <p>
              <strong>Website:</strong>{" "}
              <a
                href={movie.Website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80"
                style={{ color: colors.inputFocus }}>
                {movie.Website}
              </a>
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default MovieDetails;
