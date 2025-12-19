import { useState } from "react";
import axios from "axios";

export default function ReviewForm({ movieId, onSuccess }) {
    const [formData, setFormData] = useState({ name: "", vote: 1, text: "" });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Chiamata POST al backend
        axios.post(`http://localhost:3000/api/movies/${movieId}/reviews`, formData)
            .then(() => {
                // Resetta il form
                setFormData({ name: "", vote: 1, text: "" });
                // Avvisa il genitore che è andato tutto bene
                onSuccess();
            })
            .catch(err => console.error("Errore invio recensione", err));
    };

    return (
        <form className="review-form" onSubmit={handleSubmit}>
            <h3>Scrivi una recensione</h3>
            <input
                type="text"
                placeholder="Il tuo nome"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
            />
            <select
                value={formData.vote}
                onChange={e => setFormData({ ...formData, vote: parseInt(e.target.value) })}
            >
                <option value="1">1 Stella</option>
                <option value="2">2 Stelle</option>
                <option value="3">3 Stelle</option>
                <option value="4">4 Stelle</option>
                <option value="5">5 Stelle</option>
            </select>
            <textarea
                placeholder="La tua opinione..."
                value={formData.text}
                onChange={e => setFormData({ ...formData, text: e.target.value })}
                required
            ></textarea>
            <button type="submit">Invia Recensione</button>
        </form>
    );
}