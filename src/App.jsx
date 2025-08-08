import React from 'react';
import Header from './components/Header';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Convenios from './components/Convenios';

function App() {
  return (
    <div>
      <Header />
      <Services />
      <Convenios/>
      <About />
      <Contact />
    </div>
  );
}

export default App;
