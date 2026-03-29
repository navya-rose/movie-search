
import React, { useState } from "react";

function App() {
  const [movie, setMovie] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovie = async () => {
    if (!movie) return;

    //setLoading(true);
    setError("");
    setData(null);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?i=tt3896198&apikey=701f7464&t=${movie}`
      );
      const result = await response.json();
      console.log(result);

      if (result.Response === "False") {
        setError("Movie not found!");
      } else {
        setData(result);
      }
    } catch (err) {
      setError("Something went wrong!");
    }

    setLoading(false);
  };

  return (

    <div style={styles.container}>
      <div style={styles.background}></div>
      <div style={styles.parent}>
        <div style={styles.content}>
          <h1 >🎬 Movie Search App</h1>

          <div style={styles.searchBox}>
            <input
              type="text"
              placeholder="Enter movie title..."
              value={movie}
              onChange={(e) => setMovie(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") searchMovie();
              }}
              style={styles.input}
            />
            <button onClick={searchMovie} style={styles.button}>
              Search
            </button>
          </div>

          {loading && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {data && (
            <div style={styles.card}>
              <img
                src={data.Poster !== "N/A" ? data.Poster : ""}
                alt={data.Title}
                style={styles.poster}
              />
              <h2>{data.Title}</h2>
              <p><strong>Year:</strong> {data.Year}</p>
              <p><strong>Genre:</strong> {data.Genre}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    minHeight: "100vh",
    overflow: "hidden",
  },

  background: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage:
      "url('https://th.bing.com/th/id/R.e3c319dc7b3e43d481e4ad0cd8074492?rik=K5Bnv6qeEn3UoQ&riu=http%3a%2f%2fwww.pixelstalk.net%2fwp-content%2fuploads%2f2016%2f07%2fPlain-background-wallpapers-hd-free.jpg&ehk=vey50qFU7FJ4bVXCEzLAUiSzAcyjm8Q9FgJqHxYM%2fDo%3d&risl=&pid=ImgRaw&r=0')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(4px)",
    zIndex: -1,
  },
  parent:{
  width:"500px",
  minHeight:"200px",
  background:"rgba(0,0,0,0.7)",
  borderRadius:"10px",
  margin:"100px auto",
  padding:"30px"
},

  content: {
    position: "relative",
    color: "white",
    textAlign: "center",
    paddingTop: "50px",
    fontFamily: "Arial",
  },

 searchBox:{
  marginBottom:"10px",
  display:"flex",
  justifyContent:"center",
  gap:"10px"
},
 input: {
  height: "30px",
  padding: "8px",
  width: "250px",
  marginRight: "10px",
  borderRadius:"5px",
  border:"none"
},
 button:{
  height: "43px",
  padding:"0 20px",
  cursor:"pointer",
  background:"#e50914",
  color:"white",
  border:"none",
  borderRadius:"5px"
},
  card: {
    marginTop: "20px",
  },
  poster: {
    width: "200px",
    borderRadius: "8px",
  },
};
export default App;