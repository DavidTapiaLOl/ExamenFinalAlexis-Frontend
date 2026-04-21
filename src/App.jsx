import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // estados para guardar la información
  const [email, setEmail] = useState('');
  const [folio, setFolio] = useState('');
  
  // estados para lo siguiente (esperando), 'Procesando' (cargando), 'Aceptado' (éxito), 'Error'
  const [estatus, setEstatus] = useState('idle'); 
  const [mensaje, setMensaje] = useState('');

  // url del backend
  const API_URL = 'http://localhost:3000/api';

  // Función para enviar el formulario inicial
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación de dominio institucional
    if (!email.endsWith('@itses.edu.mx')) {
      setEstatus('Error');
      setMensaje('Solo se permiten correos institucionales (@itses.edu.mx)');
      return;
    }

    setEstatus('Procesando');
    setMensaje('Enviando solicitud...');

    try {
      await axios.post(`${API_URL}/solicitar-acceso`, { email, folio });
      setMensaje('Solicitud enviada. Esperando validación...');
    } catch (error) {
      console.log(error);
      setEstatus('Error');
      setMensaje('Hubo un error. Verifica que el folio sea válido o no esté repetido.');
      setEstatus('Error');
      // Si el backend envía un mensaje de error específico, lo mostramos
      const msjError = error.response?.data?.error || 'EL FOLIO YA NO ES VALIDO.';
      setMensaje(msjError);
    }
  };

  // Se ejecuta automáticamente si el estatus es 'Procesando'
  useEffect(() => {
    let intervalo;

    if (estatus === 'Procesando') {
      intervalo = setInterval(async () => {
        try {
          console.log("Consultando estatus de:", email);
          const response = await axios.get(`${API_URL}/verificar-estatus/${email}`);
          
          if (response.data.estatus === 'Aceptado') {
            setEstatus('Aceptado');
            setMensaje('¡Acceso concedido!');
            clearInterval(intervalo);
          }
        } catch (error) {
          console.error("Error consultando el backend", error);
        }
      }, 5000);
    }

    return () => clearInterval(intervalo);
  }, [estatus, email]);

  return (
    <div className="App">
      <div className="card-container">
        <div className="header-logo">
          <h1>Autorización de gafete</h1>
          <p className="subtitle">Sistema de gafetes</p>
        </div>

        {(estatus === 'idle' || estatus === 'Error') && (
          <form onSubmit={handleSubmit} className="formulario">
            {mensaje && <div className={`alerta ${estatus === 'Error' ? 'error' : 'info'}`}>{mensaje}</div>}
            
            <div className="input-group">
              <label>Correo Institucional:</label>
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="alumno@itses.edu.mx"
              />
            </div>
            
            <div className="input-group">
              <label>Folio de Pago:</label>
              <input 
                type="text" 
                required 
                value={folio} 
                onChange={(e) => setFolio(e.target.value)} 
                placeholder="Ej. FOLIO123"
              />
            </div>
            
            <button type="submit" className="btn-submit">Solicitar Acceso</button>
          </form>
        )}

        {estatus === 'Procesando' && (
          <div className="cargando">
            <div className="spinner"></div>
            <h2>Validando tu pago...</h2>
            <p>{mensaje}</p>
            <small>Por favor no cierres esta ventana.</small>
          </div>
        )}

        {estatus === 'Aceptado' && (
          <div className="acceso-concedido">
            <div className="success-icon">✅</div>
            <h2>¡Validación Exitosa!</h2>
            <p>Bienvenido, <strong>{email}</strong></p>
            
            <div className="gafete-vip">
              <div className="gafete-header">
                <h3>🎟️ GAFETE DIGITAL</h3>
                <span className="badge">ACCESO PERMITIDO</span>
              </div>
              <div className="gafete-body">
                <p className="label">Folio Autorizado:</p>
                <p className="folio-text">{folio}</p>
              </div>
            </div>
            
            <a href="#" className="descarga-link">⬇ Descargar Material Exclusivo</a>
          </div>
        )}
      </div>
    </div>
  );
} // <--- Esta es la llave que faltaba cerrando la función App

export default App;