import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';

const HowItWorks: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const steps = [
    {
      id: 1,
      title: 'Visit Our Store',
      desc: 'Bring your gold jewelry to our showroom. No appointment needed - walk-ins welcome.',
      icon: '📍',
      alignment: 'left',
    },
    {
      id: 2,
      title: 'Expert Evaluation',
      desc: 'Our experts will test your gold using modern XRF machines for 100% accuracy.',
      icon: '🔍',
      alignment: 'right',
    },
    {
      id: 3,
      title: 'Instant Cash',
      desc: 'Once you agree to the price, get your payment instantly via cash or bank transfer.',
      icon: '💰',
      alignment: 'left',
    },
  ];

  return (
    <section className={`${style.stHowItWorksWrapper}`} id="home">
      <div className={`${style.stGridBg}`}></div>

      <div className={`${style.stHeader}`} data-aos="fade-up">
        <h2 className={`${style.stTitle}`}>How It <span className={`${style.stHighlight}`}>Works</span></h2>
        <p className={`${style.stSubtitle}`}>Simple 3-step process to convert your gold into instant cash</p>
      </div>

      <div className={`${style.stTimelineContainer}`}>
        <div className={`${style.stCenterLine}`}></div>

        {steps.map((step, index) => (
          <div 
            key={step.id} 
            className={`${style.stTimelineItem} ${step.alignment === 'left' ? style.stLeftItem : style.stRightItem}`}
            data-aos={step.alignment === 'left' ? 'fade-right' : 'fade-left'}
          >
            <div className={`${style.stStepCard}`}>
              <div className={`${style.stIconWrapper}`}>
                <span>{step.icon}</span>
              </div>
              <h3 className={`${style.stStepTitle}`}>{step.title}</h3>
              <p className={`${style.stStepDesc}`}>{step.desc}</p>
            </div>
            <div className={`${style.stStepNumber}`}>
              {step.id}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;