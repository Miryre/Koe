import React from 'react';
import './Testimonial.css';

const Testimonial = ({
  quote = "I tried every app out there and always quit after a few weeks. Koe is the first one that actually fits how I learn—quietly, deeply, on my own time. I'm six months in and finally feel like I'm getting somewhere.",
  author = 'Maya R.',
  detail = 'learning Japanese'
}) => {
  return (
    <section className="testimonial">
      <div className="testimonial__content">
        <span className="quote-mark">"</span>
        <blockquote>{quote}</blockquote>
        <cite>— {author}, <span>{detail}</span></cite>
      </div>
    </section>
  );
};

export default Testimonial;
