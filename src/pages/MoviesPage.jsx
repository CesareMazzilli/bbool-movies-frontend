import { useGlobalContext } from "../context/GlobalContext";
import MovieCard from "../components/MovieCard";

export default function MoviesPage() {
    const { movies, loading } = useGlobalContext();

    if (loading) return <div>Caricamento...</div>;

    return (
        <div>
            <h1>I Nostri Film</h1>
            <div className="grid">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}