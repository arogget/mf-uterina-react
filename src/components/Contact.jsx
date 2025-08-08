import React from 'react';

export default function Contact() {
  return (
    <section style={styles.section}>
      <h2>Contacto</h2>
      <p>Dirección: Agustinas 681, cerca del Metro Santa Lucía, Santiago.</p>
      <p>Para reservas, escríbenos por Instagram:</p>
      <a
        href="https://www.instagram.com/uterinaclinic"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.button}
      >
        Enviar DM
      </a>
    </section>
  );
}

const styles = {
  section: {
    padding: '2rem',
    textAlign: 'center'
  },
  button: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#E1306C',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold'
  }
};