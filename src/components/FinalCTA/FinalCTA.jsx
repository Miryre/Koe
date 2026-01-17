import React from 'react';
import Button from '../Button';
import './FinalCTA.css';

const FinalCTA = ({
  headline = 'Your voice is waiting.',
  subheadline = 'Start learning the quiet way—no pressure, no gimmicks, just you and the language.',
  cta = 'Begin Your Journey',
  backgroundKanji = '声'
}) => {
  return (
    <section className="final-cta">
      <span className="final-cta__kanji">{backgroundKanji}</span>
      <h2>{headline}</h2>
      <p>{subheadline}</p>
      <Button variant="primary">{cta}</Button>
    </section>
  );
};

export default FinalCTA;
