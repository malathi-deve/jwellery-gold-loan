import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';

const UrgentCTA: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // WhatsApp லிங்க் ஃபங்ஷன்
  const handleWhatsApp = () => {
    const phoneNumber = "919876543210"; // உங்கள் 10 இலக்க போன் நம்பரை 91 உடன் இங்கே மாற்றவும்
    const message = "Hello, I want to convert my gold into cash. Can you please help me with the evaluation?";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className={`${style.stUrgentCtaWrapper}`} data-aos="zoom-in" id='contact'>
      <div className={`${style.stPatternOverlay}`}>
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`${style.stDot}`}></div>
        ))}
      </div>

      <div className={`${style.stContent}`} data-aos="fade-up" data-aos-delay="200">
        <h2 className={`${style.stTitle}`}>Need Cash Urgently?</h2>
        <p className={`${style.stDesc}`}>
          Convert your gold into instant cash today. Visit our store or contact us
          now for a free evaluation.
        </p>

        <div className={`${style.stBtnGroup}`}>
          <button className={`${style.stWhiteBtn}`}
            onClick={() => {
              const section = document.getElementById("button");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
          >Visit Store Today</button>
          <button className={`${style.stWhatsappBtn}`} onClick={handleWhatsApp}>
            <i className="fab fa-whatsapp" style={{ marginRight: '8px' }}></i> WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default UrgentCTA;