import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    // Endpoint base del tuo backend
    const apiUrl = "http://localhost:3000/api/movies";

    // Funzione per caricare tutti i film
    const fetchMovies = () => {
        setLoading(true);
        axios.get(apiUrl)
            .then(res => {
                setMovies(res.data);
            })
            .catch(err => console.error("Errore fetch movies:", err))
            .finally(() => setLoading(false));
    };

    // Carica i film appena parte l'app
    useEffect(() => {
        fetchMovies();
    }, []);

    return (
        <GlobalContext.Provider value={{ movies, loading, fetchMovies, apiUrl }}>
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobalContext = () => useContext(GlobalContext);