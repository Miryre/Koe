import React from 'react';
import Button from '../Button';
import './Pricing.css';

const defaultPlans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    features: [
      'Access to starter audio library',
      'Basic progress tracking',
      'Community forums'
    ],
    cta: 'Start Free',
    variant: 'outline',
    featured: false
  },
  {
    name: 'Premium',
    price: '$9',
    period: '/month',
    features: [
      'Full audio library, all languages',
      'Offline listening',
      'AI speaking practice',
      'Priority support'
    ],
    cta: 'Go Premium',
    variant: 'primary',
    featured: true
  }
];

const Pricing = ({
  headline = 'Simple, honest pricing.',
  subheadline = "Start free. Upgrade when you're ready.",
  plans = defaultPlans
}) => {
  return (
    <section className="pricing" id="pricing">
      <div className="section-header">
        <h2>{headline}</h2>
        <p>{subheadline}</p>
      </div>
      <div className="pricing__cards">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`pricing__card ${plan.featured ? 'pricing__card--featured' : ''}`}
          >
            <h3>{plan.name}</h3>
            <div className="pricing__price">
              {plan.price}<span>{plan.period}</span>
            </div>
            <ul className="pricing__features">
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <Button variant={plan.variant} fullWidth>{plan.cta}</Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
