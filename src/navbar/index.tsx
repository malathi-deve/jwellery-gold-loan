// // import React, { useState, useEffect } from 'react';
// // import { motion } from 'framer-motion';
// // import styles from './index.module.scss';

// // const Navbar: React.FC = () => {
// //   const [isScrolled, setIsScrolled] = useState(false);

// //   // Adds a shadow when the user scrolls
// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setIsScrolled(window.scrollY > 20);
// //     };
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   return (
// //     <nav className={`${styles.stNAvbarwrapper} ${isScrolled ? styles.scrolled : ''}`}>
// //       <div className={styles.navContainer}>
// //         {/* Logo Section */}
// //         <motion.div 
// //           className={styles.logo}
// //           initial={{ opacity: 0, x: -20 }}
// //           animate={{ opacity: 1, x: 0 }}
// //           transition={{ duration: 0.5 }}
// //         >
// //           <span className={styles.orangeText}>GOLD</span>
// //           <span className={styles.darkText}>CASH</span>
// //         </motion.div>

// //         {/* Desktop Navigation */}
// //         <div className={styles.menuLinks}>
// //           <a href="#home">Home</a>
// //           <a href="#rates">Rate Chart</a>
// //           <a href="#about">About Us</a>

// //           <motion.button 
// //             className={styles.contactBtn}
// //             whileHover={{ scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //           >
// //             Contact Now
// //           </motion.button>
// //         </div>

// //         {/* Mobile Menu Icon (Visual Only) */}
// //         <div className={styles.mobileToggle}>
// //           <span></span>
// //           <span></span>
// //           <span></span>
// //         </div>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;
// import React, { useState } from 'react';
// import style from './index.module.scss';

// const Navbar: React.FC = () => {
//   // Mobile menu toggle logic
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeLink, setActiveLink] = useState('Home');

//   const navLinks = ['Home', 'About Us', 'Services', 'Live Gold Rate', 'Contact'];

//   return (
//     <header className={style.stHeader}>
//       <nav className={style.stNavbar}>
//         {/* Logo Section - Professional Branding */}
//         <div className={style.stLogoContainer}>
//           <span className={style.stLogo}>BEST MONEY</span>
//           <span className={style.stGoldAccent}>GOLD</span>
//         </div>

//         {/* Navigation Links - Desktop View */}
//         <div className={`${style.stNavLinks} ${isMenuOpen ? style.stNavActive : ''}`}>
//           {navLinks.map((link) => (
//             <a 
//               key={link} 
//               href={`#${link.toLowerCase().replace(/ /g, '')}`}
//               className={activeLink === link ? style.active : ''}
//               onClick={() => {
//                 setActiveLink(link);
//                 setIsMenuOpen(false); // Close mobile menu after click
//               }}
//             >
//               {link}
//             </a>
//           ))}
//           {/* Mobile Only button */}
//           <button className={style.stNavbarBtnMobile}>Get Free Quote</button>
//         </div>

//         {/* Action Button - Desktop Only */}
//         <button className={style.stNavbarBtn}>Get Free Quote</button>

//         {/* Mobile Hamburger Menu Icon */}
//         <div 
//           className={style.stHamburger} 
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           <span className={`${style.stLine} ${isMenuOpen ? style.stLine1 : ''}`}></span>
//           <span className={`${style.stLine} ${isMenuOpen ? style.stLine2 : ''}`}></span>
//           <span className={`${style.stLine} ${isMenuOpen ? style.stLine3 : ''}`}></span>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';
import ContactSection from '../form';
import { useState, useEffect } from 'react';

const GoldNavbar: React.FC = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        AOS.init({ duration: 800 });
    }, []);

    return (
        <nav className={style.stNavbarWrapper} data-aos="fade-down">
            <div className={style.stContainer}>
                <div className={style.stLogoSection}>
                    <div className={style.stLogoIcon}>
                        <div className={style.stLayer}></div>
                        <div className={style.stLayer}></div>
                        <div className={style.stLayer}></div>
                    </div>
                    <div className={style.stBrandName}>
                        <h1 className={style.stMainTitle}>Instant Cash</h1>
                        <span className={style.stSubTitle}>For Gold</span>
                    </div>
                </div>
                <div className={`${style.stNavLinks} ${isOpen ? style.stActiveLinks : ''}`}>
                    <a href="#rates" className={style.stLink} onClick={() => setIsOpen(false)}>Gold Rates</a>
                    <a href="#home" className={style.stLink} onClick={() => setIsOpen(false)}>How It Works</a>
                    <a href="#reviews" className={style.stLink} onClick={() => setIsOpen(false)}>Reviews</a>
                    <a href="#contact" className={style.stLink} onClick={() => setIsOpen(false)}>Contact</a>

                    <button
                        className={style.stQuoteBtn}
                        onClick={() => {
                            const section = document.getElementById("button");
                            section?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Get Quote
                    </button>
                </div>
                <div className={style.stMobileMenu} onClick={() => setIsOpen(!isOpen)}>
                    <span className={isOpen ? style.line1 : ''}></span>
                    <span className={isOpen ? style.line2 : ''}></span>
                    <span className={isOpen ? style.line3 : ''}></span>
                </div>
                {showForm && <ContactSection />}
            </div>
        </nav>
    );
};

export default GoldNavbar;