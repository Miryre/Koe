import React from 'react';
import './Features.css';

const defaultFeatures = [
  {
    title: 'Immersive Audio Library',
    description: 'Hundreds of hours of native content—from beginner dialogues to advanced podcasts—organized by level and interest.'
  },
  {
    title: 'No Streak Pressure',
    description: 'Progress at your rhythm. Koe tracks your growth without guilt-tripping you for missing a day.'
  },
  {
    title: 'Minimal, Focused Interface',
    description: 'A clean experience that respects your attention. No clutter, no ads, no chaos.'
  },
  {
    title: 'Introvert-Friendly Practice',
    description: "Speaking exercises you can do alone, with AI feedback that's constructive, not judgmental."
  }
];

const Features = ({
  headline = 'Designed for depth, not distraction.',
  subheadline = 'Every feature serves your focus.',
  features = defaultFeatures
}) => {
  return (
    <section className="features" id="features">
      <div className="section-header">
        <h2>{headline}</h2>
        <p>{subheadline}</p>
      </div>
      <div className="feature-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
