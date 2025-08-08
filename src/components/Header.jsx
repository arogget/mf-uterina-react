import React from 'react';

export default function Header() {
  return (
    <header style={styles.header}>
      <img src="/logo.svg" alt="UterinaClinic Logo" style={styles.logo} />
      <h1>UterinaClinic</h1>
      <p>Cuidamos tu salud femenina</p>
      <a
        href="https://www.instagram.com/uterinaclinic"
        target="_blank"
        rel="noopener noreferrer"
        >
        Síguenos en Instagram
      </a>
    </header>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#f8f4f9',
  },
  logo: {
    width: '120px',
    height: 'auto',
    marginBottom: '1rem'
  }  
};