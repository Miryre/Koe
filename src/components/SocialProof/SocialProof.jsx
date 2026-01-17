import React from 'react';
import './SocialProof.css';

const SocialProof = ({
  learners = '12,000+',
  countries = '40',
  rating = '4.9'
}) => {
  return (
    <section className="social-proof">
      <p>
        Trusted by <span>{learners}</span> learners in <span>{countries}</span> countries 
        &nbsp;·&nbsp; ★★★★★ {rating} rating
      </p>
    </section>
  );
};

export default SocialProof;
