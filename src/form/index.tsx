import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';
import { useNavigate } from 'react-router-dom';

const ContactSection: React.FC = () => {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);
    const navigate=useNavigate()
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  navigate("/thankyou");
};
    return (
        <section id="button" className={style.stContactWrapper}>
            <div className={style.stContainer}>
                <div className={style.stImageCol} data-aos="fade-right">
                    <div className={style.stCircularFrame}>
                        <img src="/cf595041-d795-441b-bcff-42958cdde312.jfif" alt="Gold Model" className={style.stHeroImg} />
                        <div className={`${style.stKaratDot} ${style.stDotTop}`}></div>
                        <div className={`${style.stKaratDot} ${style.stDotRight}`}></div>
                        <div className={`${style.stKaratDot} ${style.stDotBottom}`}></div>
                        <div className={`${style.stKaratDot} ${style.stDotLeft}`}></div>
                        <div className={style.stFloatingLabel}>24K</div>
                    </div>
                </div>
                <div className={style.stFormCol} data-aos="fade-left">
                    <div className={style.stFormCard}>
                        <h2 className={style.stFormTitle}>Get a <span className={style.stHighlight}>Free Quote</span></h2>
                        <p className={style.stFormSubtitle}>Fill the form below to get instant cash for your gold.</p>
                        
                        <form className={style.stForm}>
                            <div className={style.stInputGroup}>
                                <label>Full Name</label>
                                <input type="text" placeholder="Enter your name" required />
                            </div>
                            <div className={style.stInputGroup}>
                                <label>Phone Number</label>
                                <input type="tel" placeholder="Enter phone number" required />
                            </div>

                            <div className={style.stInputGroup}>
                                <label>Approx. Gold Weight (Grams)</label>
                                <input type="number" placeholder="Ex: 10g" required />
                            </div>

                            <button type="submit" className={style.stSubmitBtn} onClick={handleSubmit}>
                                Get Instant Cash Now
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ContactSection;