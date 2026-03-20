import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';

const WhyChooseUs: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    {
      title: 'Instant Cash Payment',
      desc: 'Walk in with gold, walk out with cash. No waiting, no delays.',
      icon: '💵',
    },
    {
      title: 'Live Gold Market Rate',
      desc: 'We use real-time market prices for fair and accurate valuation.',
      icon: '📈',
    },
    {
      title: '100% Safe & Transparent',
      desc: 'Complete transparency in testing, weighing, and pricing.',
      icon: '🛡️',
      active: true, 
    },
    {
      title: 'Quick 5-Minute Evaluation',
      desc: 'Modern testing equipment for fast and accurate assessment.',
      icon: '⚡',
    },
  ];

  return (
    <section className={`${style.stWhyChooseWrapper}`}>
      <div className={`${style.stHeader}`} data-aos="fade-up">
        <h2 className={`${style.stTitle}`}>
          Why <span className={`${style.stTextHighlight}`}>Choose</span> Us
        </h2>
        <p className={`${style.stSubtitle}`}>
          Experience premium service with unmatched transparency and trust
        </p>
      </div>

      <div className={`${style.stFeatureGrid}`}>
        {features.map((item, index) => (
          <div 
            key={index}
            className={`${style.stFeatureCard} ${item.active ? style.stActiveCard : ''}`}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className={`${style.stIconWrapper}`}>
              <span className={`${style.stIcon}`}>{item.icon}</span>
            </div>
            <h3 className={`${style.stFeatureTitle}`}>{item.title}</h3>
            <p className={`${style.stFeatureDesc}`}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;