import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
    // Nota: Assicurati che le immagini siano nella cartella public del SERVER
    // L'URL sarà http://localhost:3000/images/nomefile.jpg
    const imageUrl = `http://localhost:3000/images/${movie.image}`;

    return (
        <div className="card">
            <img src={imageUrl} alt={movie.title} className="card-img" />
            <div className="card-body">
                <h3>{movie.title}</h3>
                <p>{movie.genre} ({movie.release_year})</p>
                <Link to={`/movies/${movie.id}`} className="btn">Dettagli</Link>
            </div>
        </div>
    );
}