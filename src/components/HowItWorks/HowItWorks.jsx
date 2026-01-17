import React from 'react';
import './HowItWorks.css';

const defaultSteps = [
  {
    number: '01',
    title: 'Listen First',
    description: 'Build comprehension naturally through curated audio—conversations, stories, and lessons designed for real-world understanding.'
  },
  {
    number: '02',
    title: 'Learn in Context',
    description: 'No flashcard grinding. Vocabulary and grammar emerge through immersion, the way you actually acquired your first language.'
  },
  {
    number: '03',
    title: 'Speak When Ready',
    description: 'Gentle prompts invite you to practice speaking—only when you feel prepared, never forced.'
  }
];

const HowItWorks = ({
  headline = 'A calmer path to fluency.',
  subheadline = 'Three principles guide everything we build.',
  steps = defaultSteps
}) => {
  return (
    <section className="how-it-works" id="how">
      <div className="section-header">
        <h2>{headline}</h2>
        <p>{subheadline}</p>
      </div>
      <div className="steps">
        {steps.map((step, index) => (
          <div 
            key={step.number} 
            className="step"
            style={{ animationDelay: `${0.1 * (index + 1)}s` }}
          >
            <span className="step__number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
