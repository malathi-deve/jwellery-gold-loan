import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';

const GoldFooter: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <footer className={`${style.stFooterWrapper}`}>
      <div className={`${style.stContainer}`}>
        <div className={`${style.stBrandCol}`} data-aos="fade-up">
          <div className={`${style.stLogoSection}`}>
            <div className={`${style.stLogoIcon}`}>
              <div className={`${style.stLayer}`}></div>
              <div className={`${style.stLayer}`}></div>
              <div className={`${style.stLayer}`}></div>
            </div>
            <div className={`${style.stBrandName}`}>
              <h3 className={`${style.stMainTitle}`}>Instant Cash</h3>
              <span className={`${style.stSubTitle}`}>For Gold</span>
            </div>
          </div>
          <p className={`${style.stBrandDesc}`}>
            Your trusted partner for instant gold exchange. Get the best rates with complete transparency.
          </p>
        </div>
        <div className={`${style.stLinkCol}`} data-aos="fade-up" data-aos-delay="100">
          <h4 className={`${style.stColTitle}`}>Quick Links</h4>
          <ul className={`${style.stLinks}`}>
            <li>Today's Gold Rate</li>
            <li>How It Works</li>
            <li>Customer Reviews</li>
            <li>Gold Calculator</li>
          </ul>
        </div>
        <div className={`${style.stContactCol}`} data-aos="fade-up" data-aos-delay="200">
          <h4 className={`${style.stColTitle}`}>Contact Us</h4>
          <div className={`${style.stContactInfo}`}>
            <p>📍 123, araikulam, <br /> tirunelveli - 600002</p>
            <p>📞 +91 123456787</p>
            <p>🕒 Mon-Sat: 10AM - 8PM</p>
          </div>
        </div>
        <div className={`${style.stMapCol}`} data-aos="fade-up" data-aos-delay="300">
          <h4 className={`${style.stColTitle}`}>Find Us</h4>
          <div className={`${style.stMapPlaceholder}`}>
            <div className={`${style.stMapCard}`}>
              <span>Google Maps View</span>
              <div className={`${style.stPin}`}>📍</div>
            </div>
          </div>
          <div className={`${style.stSocialLinks}`}>
            <span className={`${style.stSocialIcon}`}>f</span>
            <span className={`${style.stSocialIcon}`}>ig</span>
            <span className={`${style.stSocialIcon}`}>yt</span>
          </div>
        </div>

      </div>
      <div className={`${style.stBottomBar}`}>
        <p>© 2026 Instant Cash for Gold. All rights reserved.</p>
        <div className={`${style.stLegalLinks}`}>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default GoldFooter;