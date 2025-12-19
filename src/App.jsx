import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import SingleMoviePage from "./pages/SingleMoviePage";
import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="logo">BBool Movies 🎬</Link>
          <div className="links">
            <Link to="/">Home</Link>
            <Link to="/movies">Tutti i Film</Link>
          </div>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movies/:id" element={<SingleMoviePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;