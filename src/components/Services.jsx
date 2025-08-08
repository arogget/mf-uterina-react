import React, { useState } from 'react';

const servicios = [
  {
    id: 1,
    nombre: 'Consultas ginecológicas',
    descripcion:
      'Atención personalizada para control y cuidado de la salud femenina en todas sus etapas.'
  },  
  {
    id: 2,
    nombre: 'Consultas obstétricas',
    descripcion:
      'Atención personalizada para control y cuidado de la salud femenina en todas sus etapas.'
  },
  {
    id: 3,
    nombre: 'Asesoría en lactancia',
    descripcion:
      'Ayuda con dolor, aumento de producción y técnicas para extracción de leche.'
  },
  {
    id: 4,
    nombre: 'Perforaciones y piercings',
    descripcion:
      'Realizamos perforaciones con técnica aséptica y profesional para tu seguridad.'
  },
  {
    id: 5,
    nombre: 'Convenios',
    descripcion: 'Precios preferenciales: CLP 4.000 los primeros 2 meses, luego CLP 6.000.'
  }
];

export default function Services() {
  const [selectedId, setSelectedId] = useState(null);

  const toggleService = (id) => {
    setSelectedId(selectedId === id ? null : id);
  };

  return (
    <section style={styles.section}>
      <h2>Servicios</h2>
      <div style={styles.container}>
        {servicios.map((servicio) => (
          <div key={servicio.id} style={styles.serviceBox}>
            <button
              onClick={() => toggleService(servicio.id)}
              style={{
                ...styles.button,
                backgroundColor: selectedId === servicio.id ? '#5a2c6c' : '#d6b1d8',
                color: selectedId === servicio.id ? '#fff' : '#5a2c6c'
              }}
              aria-expanded={selectedId === servicio.id}
              aria-controls={`desc-${servicio.id}`}
            >
              {servicio.nombre}
            </button>
            {selectedId === servicio.id && (
              <p id={`desc-${servicio.id}`} style={styles.description}>
                {servicio.descripcion}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: '2rem' },
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    justifyContent: 'center'
  },
  serviceBox: {
    flex: '0 0 200px',
    textAlign: 'center'
  },
  button: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
    padding: '1rem',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'background-color 0.3s, color 0.3s'
  },
  description: {
    marginTop: '0.5rem',
    fontSize: '0.9rem',
    color: '#333',
    padding: '0 0.5rem'
  }
};