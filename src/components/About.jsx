import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';


const matronas = [
  { 
    nombre: 'Matrona Constanza Cortes Obal', 
    specialty: 'Ginecología',
    image: '/matrona1.jpg'
  }, 
  {
    nombre: 'Matrona Miriam', 
    specialty: 'Neonatología',
    image: '/matrona2.jpg'
  },
  {
    nombre: 'Matrona Vaithiare', 
    specialty: 'Ginecología',
    image: '/matrona3.jpg'
  }
];


export default function About() {
  return (
    <section style={{ padding: '2rem' }}>
      <h2>Sobre Nosotras</h2>
      <p>
        UterinaClinic es un centro de salud femenina ubicado en Agustinas 681,
        Metro Santa Lucía. Ofrecemos atención ginecológica, obstétrica, asesoría
        en lactancia y perforaciones seguras y profesionales.
            Somos un equipo de matronas comprometidas con tu bienestar ginecológico y
        obstétrico. Aquí te presentamos a nuestro equipo:
      </p>


        <Swiper spaceBetween={30} slidesPerView={1} style={{ maxWidth: '500px' }}>
            {matronas.map((matrona, index) => (
            <SwiperSlide key={index}>
                <div style={{ textAlign: 'center' }}>
                <img 
                    src={matrona.image} 
                    alt={matrona.nombre} 
                    style={{
                     width: '100%',
                     height: 'auto',
                     borderRadius: '8px',
                     marginBottom: '1rem'
                    }} 
                />
                <h3>{matrona.nombre}</h3>
                <p>{matrona.specialty}</p>
                </div>
            </SwiperSlide>  
            ))}
        </Swiper> 
    </section>
  );
}

const styles = {
  section: { padding: '2rem' }
};