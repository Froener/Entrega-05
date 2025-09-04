import MovieCard from "./MovieCard";

const MovieList = ({ movies, favorites, toggleFavorite }) => {
  return (
    <section className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 items-start w-full max-w-7xl h-full mt-6 sm:mt-10 mb-6 text-white gap-4 sm:gap-6 lg:gap-10">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </section>
  );
};

export default MovieList;
