import MovieList from "./MovieList";
import Pagination from "./Pagination";
import { useTheme } from "./useTheme";

const Content = ({
  movies,
  favorites,
  toggleFavorite,
  currentPage,
  totalPages,
  totalResults,
  onPageChange,
  searchTerm,
  error,
}) => {
  const { colors } = useTheme();

  return (
    <main
      className="flex flex-col justify-start align-top min-h-[calc(100vh-80px)] px-4"
      style={{ backgroundColor: colors.mainBg }}>
      {error ? (
        <div className="flex justify-center mt-6">
          <h1
            className="font-bold text-2xl sm:text-4xl text-center"
            style={{ color: colors.errorText }}>
            {error}
          </h1>
        </div>
      ) : movies && movies.length ? (
        <>
          {/* Movie list */}
          <div className="flex justify-center">
            <MovieList
              movies={movies}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
          {/* Results info */}
          <div className="flex justify-center mb-6">
            <p className="text-sm" style={{ color: colors.secondaryText }}>
              {searchTerm && (
                <>
                  Showing results for "
                  <span style={{ color: colors.primaryText }}>
                    {searchTerm}
                  </span>
                  " - Page {currentPage} of {totalPages} ({totalResults} total
                  results)
                </>
              )}
            </p>
          </div>
        </>
      ) : (
        <div className="flex justify-center mt-6">
          <h1
            className="font-bold text-2xl sm:text-4xl text-center"
            style={{ color: colors.primaryText }}>
            Search for your favorite movies!
          </h1>
        </div>
      )}
    </main>
  );
};

export default Content;
