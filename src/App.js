import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const fetchTrendingMovies = async () => {

    const response = await fetch(
      `https://www.omdbapi.com/?s=Marvel&apikey=564727fa`
    );

    const data = await response.json();

    setMovies(data.Search || []);

  };

  const searchMovies = async () => {

    if (!movie) return;

    setLoading(true);
    setError("");

    const response = await fetch(
      `https://www.omdbapi.com/?s=${movie}&apikey=564727fa`
    );

    const data = await response.json();

    if (data.Response === "False") {

      setError("Movie not found");
      setMovies([]);

    } else {

      setMovies(data.Search);

    }

    setLoading(false);

  };

  const getMovieDetails = async (id) => {

    const response = await fetch(
      `https://www.omdbapi.com/?i=${id}&apikey=564727fa`
    );

    const data = await response.json();

    setSelectedMovie(data);

  };

  useEffect(() => {

    fetchTrendingMovies();

  }, []);

  return (

    <div className={darkMode ? "container dark" : "container light"}>

      <h1>🎬 Movie App</h1>

      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="search-box">

        <input
          className="input"
          placeholder="Search movie"
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchMovies();
            }
          }}
        />

        <button
          className="button"
          onClick={searchMovies}
        >
          Search
        </button>

      </div>

      <h2>🔥 Trending Movies</h2>

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      <div className="movie-grid">

        {movies.map((m) => (

          <div
            className="movie-card"
            key={m.imdbID}
            onClick={() => getMovieDetails(m.imdbID)}
          >

            <img
              src={m.Poster}
              alt={m.Title}
            />

            <h3>{m.Title}</h3>

            <p>{m.Year}</p>

          </div>

        ))}

      </div>

      {selectedMovie && (

        <div className="popup">

          <div className="popup-content">

            <button
              className="close-btn"
              onClick={() => setSelectedMovie(null)}
            >
              ✖
            </button>

            <img
              src={selectedMovie.Poster}
              alt={selectedMovie.Title}
            />

            <h2>{selectedMovie.Title}</h2>

            <p>{selectedMovie.Plot}</p>

            <p>
              ⭐ {selectedMovie.imdbRating}
            </p>

            <p>
              🎭 {selectedMovie.Genre}
            </p>

            <p>
              👨‍🎤 {selectedMovie.Actors}
            </p>

            <a
              href={`https://www.youtube.com/results?search_query=${selectedMovie.Title}+trailer`}
              target="_blank"
              rel="noreferrer"
            >
              <button className="trailer-btn">
                ▶ Watch Trailer
              </button>
            </a>

          </div>

        </div>

      )}

    </div>

  );

}

export default App;