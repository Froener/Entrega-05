import MovieCard from "./MovieCard";
import { useTheme } from "./useTheme";
import { ThemeProvider } from "./ThemeContext";

const FavoriteList = ({ favorites, toggleFavorite }) => {
  const { colors } = useTheme();

  return (
    <main
      className="flex justify-center align-top min-h-[calc(100vh-80px)] px-4"
      style={{ backgroundColor: colors.mainBg }}>
      {favorites && favorites.length ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 items-start w-full max-w-7xl h-full mt-6 mb-6 sm:mt-10 gap-4 sm:gap-6 lg:gap-10">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </section>
      ) : (
        <h1
          className="mt-6 font-bold text-2xl sm:text-4xl text-center"
          style={{ color: colors.primaryText }}>
          Add movies to your favorite list
        </h1>
      )}
    </main>
  );
};

export default FavoriteList;
