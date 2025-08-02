import { useState } from 'react';
import './App.css';
import Home from './Componnents/Home';
import History from './Componnents/Histoy';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const showHome = () => setActiveTab('home');
  const showHistory = () => setActiveTab('history');
  

  return (
    <>
      <div className="container py-4">
        <h1 className="text-center my-4 text-primary fw-bold">🐱 Bienvenido a mi aplicación</h1>
        <p className="text-center mb-4">
          Esta es una aplicación simple para mostrar datos aleatorios con la API de Cat Facts.
        </p>

        <div className="d-flex justify-content-center mb-4 gap-2">
          <button
            className={`btn ${activeTab === 'home' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={showHome}
          >
            Generar
          </button>
          <button
            className={`btn ${activeTab === 'history' ? 'btn-secondary' : 'btn-outline-secondary'}`}
            onClick={showHistory}
          >
            Historial
          </button>
        </div>

        <div className="card shadow p-3">
          {activeTab === 'history' ? <History /> : <Home />}
        </div>
      </div>
    </>
  );
}

export default App;
