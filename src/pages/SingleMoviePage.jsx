import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReviewForm from "../components/ReviewForm";

export default function SingleMoviePage() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    // Funzione per caricare il film (utile per richiamarla dopo l'invio della recensione)
    const fetchMovie = () => {
        axios.get(`http://localhost:3000/api/movies/${id}`)
            .then(res => setMovie(res.data))
            .catch(err => console.error("Errore fetch movie", err));
    };

    useEffect(() => {
        fetchMovie();
    }, [id]);

    if (!movie) return <div>Caricamento...</div>;

    return (
        <div className="detail-page">
            <Link to="/movies">⬅ Torna indietro</Link>

            <div className="movie-header">
                <img src={`http://localhost:3000/images/${movie.image}`} alt={movie.title} />
                <div>
                    <h1>{movie.title}</h1>
                    <p><strong>Regista:</strong> {movie.director}</p>
                    <p><strong>Anno:</strong> {movie.release_year}</p>
                    <p className="abstract">{movie.abstract}</p>
                </div>
            </div>

            <hr />

            <div className="reviews-section">
                <h2>Recensioni</h2>
                {movie.reviews && movie.reviews.length > 0 ? (
                    <ul>
                        {movie.reviews.map(review => (
                            <li key={review.id} className="review-card">
                                <strong>{review.name}</strong> - {review.vote}/5 ⭐
                                <p>{review.text}</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Nessuna recensione ancora. Sii il primo!</p>
                )}

                {/* Passiamo fetchMovie come callback per ricaricare i dati dopo l'invio */}
                <ReviewForm movieId={id} onSuccess={fetchMovie} />
            </div>
        </div>
    );
}