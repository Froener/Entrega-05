import { useState } from "react";
import { FaRegHeart, FaHeart, FaAngleDown, FaAngleUp } from "react-icons/fa";
import { useTheme } from "./useTheme";
import { ThemeProvider } from "./ThemeContext";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie, favorites, toggleFavorite }) => {
  const [showDetails, setShowDetails] = useState(false);
  const { colors } = useTheme();
  const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col justify-start border  w-full max-w-xs mx-auto px-3 pb-3 pt-0  sm:px-4 sm:pb-4 "
      style={{
        backgroundColor: colors.cardBg,
        borderColor: colors.cardBorder,
      }}>
      <div className="flex items-center justify-center min-h-[4rem] sm:min-h-[7.25rem] text-center px-2">
        <h3
          className="font-semibold line-clamp-3 text-lg sm:text-xl"
          style={{ color: colors.primaryText }}>
          {movie.Title}
        </h3>
      </div>

      {movie.Poster !== "N/A" && (
        <img
          onClick={() => navigate(`/movie/${movie.imdbID}`)}
          className="mx-auto w-full max-w-[200px] sm:max-w-[254px] h-auto aspect-[2/3] object-cover"
          src={movie.Poster}
          alt={movie.Title}
        />
      )}
      <p className=" mt-1 text-center" style={{ color: colors.secondaryText }}>
        {movie.Year}
      </p>
      <div className="flex mt-4 justify-between items-center w-full ">
        {!showDetails ? (
          <FaAngleDown
            size={"1.25rem"}
            color={colors.primaryText}
            onClick={() => setShowDetails(!showDetails)}
            className="cursor-pointer sm:text-2xl"
          />
        ) : (
          <FaAngleUp
            size={"1.25rem"}
            color={colors.primaryText}
            onClick={() => setShowDetails(!showDetails)}
            className="cursor-pointer sm:text-2xl"
          />
        )}

        {!isFavorite ? (
          <FaRegHeart
            size={"1.25rem"}
            color={colors.primaryText}
            onClick={() => toggleFavorite(movie)}
            className="cursor-pointer"
          />
        ) : (
          <FaHeart
            color="#e31b23"
            size={"1.25rem"}
            onClick={() => toggleFavorite(movie)}
            className="cursor-pointer"
          />
        )}
      </div>

      {showDetails && (
        <div
          className="mt-1 text-left text-balance text-sm sm:text-base max-w-2xs"
          style={{ color: colors.primaryText }}>
          <ul>
            <li
              className="border-b py-1"
              style={{ borderColor: colors.detailsBorder }}>
              <strong>Director: </strong>
              {movie.Director}
            </li>
            <li
              className="border-b py-1"
              style={{ borderColor: colors.detailsBorder }}>
              <strong>Cast: </strong>
              {movie.Actors}
            </li>
            <li
              className="border-b py-1"
              style={{ borderColor: colors.detailsBorder }}>
              <strong>Plot: </strong>
              {movie.Plot}
            </li>
            <li
              className="border-b py-1"
              style={{ borderColor: colors.detailsBorder }}>
              <strong>IMDb: </strong>
              {movie.imdbRating}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
