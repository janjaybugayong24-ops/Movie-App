import "../css/Favorites.css";
import { useMoveContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
function Favorites() {
  const { favorites } = useMoveContext();
  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="favorites-empty">
        <h2>No Favorite Movies yet</h2>
        <p>Start adding movies to your favorites and they will appear here!</p>
      </div>
    </>
  );
}

export default Favorites;
