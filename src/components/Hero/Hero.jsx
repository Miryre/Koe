import React from 'react';
import Button from '../Button';
import './Hero.css';

const Hero = ({
  headline = 'Language, <em>quietly</em> mastered.',
  subheadline = 'Koe is an audio-first language app designed for deep learners—not streak chasers. Immerse yourself at your own pace, no pressure, no gimmicks.',
  primaryCta = 'Begin Your Journey',
  secondaryCta = 'See How It Works',
  secondaryCtaHref = '#how'
}) => {
  return (
    <section className="hero">
      <div className="hero__content fade-in-up">
        <h1 dangerouslySetInnerHTML={{ __html: headline }} />
        <p>{subheadline}</p>
        <div className="hero__buttons">
          <Button variant="primary">{primaryCta}</Button>
          <Button variant="outline" href={secondaryCtaHref}>{secondaryCta}</Button>
        </div>
      </div>
      
      <div className="hero__visual">
        <div className="ink-stroke ink-stroke--1"></div>
        <div className="ink-stroke ink-stroke--2"></div>
        <div className="ink-stroke ink-stroke--3"></div>
      </div>
      
      <div className="brush-accent"></div>
    </section>
  );
};

export default Hero;
