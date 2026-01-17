import React from 'react';
import './Problem.css';

const Problem = ({
  headline = "Learning a language shouldn't feel like a game you're losing.",
  paragraphs = [
    "Most apps reward speed over depth. They gamify progress until learning becomes another notification demanding your attention.",
    "You end up chasing streaks instead of fluency—burning out before you ever feel confident speaking."
  ],
  conclusion = "Koe was built for a different kind of learner.",
  kanjiLarge = "静",
  kanjiOverlay = "静けさ"
}) => {
  return (
    <section className="problem">
      <div className="problem__text">
        <h2>{headline}</h2>
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
        <p><strong>{conclusion}</strong></p>
      </div>
      <div className="problem__visual">
        <span className="kanji-large">{kanjiLarge}</span>
        <span className="kanji-overlay">{kanjiOverlay}</span>
      </div>
    </section>
  );
};

export default Problem;
