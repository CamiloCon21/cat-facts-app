import { useEffect, useState, useRef } from "react";

function Home() {
  const [data, setData] = useState(null);
  const URL = "http://localhost:5150/";

  // Guarda si es la primera carga
  const firstLoad = useRef(true);

  // Estado para el texto fijo
  const [datos, setDatos] = useState({
    fact: "",
    query: "",
  });

  // Trae todo en la primera carga
  const fetchInitial = () => {
    fetch(`${URL}api/Facts/gif`)
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        if (firstLoad.current) {
          setDatos({
            fact: data.fact,
            query: data.query,
          });
          firstLoad.current = false;
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  // Solo refresca el GIF
  const refreshGif = () => {
    fetch(`${URL}api/Facts/gif`)
      .then((response) => response.json())
      .then((data) => {
        // Solo actualiza el gif, no toca el texto
        setData((prev) => ({
          ...prev,
          gifUrl: data.gifUrl,
        }));
      })
      .catch((error) => console.error("Error:", error));
  };

  useEffect(() => {
    fetchInitial();
  }, []);

  return (
    <div className="container mt-4">
      {!data && <p>Cargando...</p>}
      {data && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          {/* GIF */}
          <div>
            <img
              src={data.gifUrl}
              alt={data.query}
              style={{
                maxWidth: "250px",
                borderRadius: "8px",
                boxShadow: "0 0 10px rgba(0,0,0,0.2)",
              }}
            />
          </div>
          {/* Texto */}
          <div style={{ maxWidth: "400px" }}>
            <h3>{datos.query}</h3>
            <p>{datos.fact}</p>
            <button className="btn btn-primary mt-3" onClick={refreshGif}>
              Refrescar GIF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
