import React from 'react';
import HeroSection from './components/HeroSection';
import AnimatedFeatures from './components/AnimatedFeatures';
import './scss/main.scss';

function App() {
  return (
    <div className="App">
      <h1>React is making!</h1>
      <HeroSection />
      <AnimatedFeatures />
    </div>
  );
}

export default App;
