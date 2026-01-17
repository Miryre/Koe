import React from 'react';
import {
  Navbar,
  Hero,
  SocialProof,
  Problem,
  HowItWorks,
  Features,
  Testimonial,
  Pricing,
  FinalCTA,
  Footer
} from './components';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <SocialProof />
      <Problem />
      <HowItWorks />
      <Features />
      <Testimonial />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
