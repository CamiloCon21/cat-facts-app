import { useEffect, useState } from "react";

function History() {
  const [data, setData] = useState([]);

  useEffect(() => {
    var URL = "http://localhost:5150/";
    fetch(`${URL}api/Facts/history`)
      .then((response) => response.json())
      .then((data) => {
        setData(data);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="container">
      <h1 className="text-center my-4">Historial de Generaciones</h1>
      <p className="text-center">
        Aquí se mostrarán las últimas generaciones de datos aleatorios.
      </p>
      <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table className="table table-bordered mt-4 mb-0">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Fact</th>
              <th>Query</th>
              <th>GIF</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{new Date(item.fechaBusqueda).toLocaleString()}</td>
                <td>{item.factCompleto}</td>
                <td>{item.queryUsado}</td>
                <td>
                  <a href={item.gifUrl} target="_blank" rel="noopener noreferrer">
                    Ver GIF
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default History;