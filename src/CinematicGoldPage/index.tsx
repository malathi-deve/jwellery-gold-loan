import React from 'react';
import { motion, Variants } from 'framer-motion';
import styles from './index.module.scss';

// Explicitly typed variants to solve the TS error
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.9] } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { duration: 1, ease: "easeOut" } 
  }
};

const GoldCashFullPage: React.FC = () => {
  return (
    <div className={styles.stMainPageWrapper}>
      {/* --- HERO SECTION --- */}
      <section className={styles.stHeroSection}>
        <motion.div 
          className={styles.heroGlow}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className={styles.container}>
          <motion.div 
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className={styles.trustBadge}>
              <span className={styles.pulse}></span> Live Market Rates
            </motion.span>
            
            <motion.h1 variants={fadeInUp} className={styles.mainTitle}>
              Get The <span className={styles.orangeHighlight}>Maximum Value</span> <br />
              For Your Old Gold.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className={styles.subText}>
              பழைய தங்கத்தை சிறந்த விலைக்கு விற்று உடனடி பணம் பெறுங்கள். 
              Transparent testing. Instant spot payment. No hidden deductions.
            </motion.p>
            
            <motion.div variants={fadeInUp} className={styles.btnGroup}>
              <button className={styles.primaryBtn}>Sell Gold Now</button>
              <button className={styles.secondaryBtn}>View Rate Chart</button>
            </motion.div>
          </motion.div>

          <motion.div 
            className={styles.heroVisual}
            initial="hidden"
            animate="visible"
            variants={imageReveal}
          >
            <div className={styles.goldCard}>
              <div className={styles.cardHeader}>
                <span>Current 22K Rate</span>
                <div className={styles.trendUp}>↑ High</div>
              </div>
              <h2>₹6,210.00</h2>
              <p>/ Per Gram</p>
              <div className={styles.shine}></div>
            </div>
            <motion.div 
              className={styles.circle1}
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className={styles.stProcessSection}>
        <div className={styles.container}>
          <motion.div 
            className={styles.sectionHeader}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h4 className={styles.orangeText}>How it Works</h4>
            <h2 className={styles.darkText}>Simple 3-Step Process</h2>
          </motion.div>

          <motion.div 
            className={styles.processGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { id: '01', t: 'Evaluation', d: 'Professional evaluation of your jewelry.' },
              { id: '02', t: 'Purity Check', d: 'Advanced XRF testing done in your presence.' },
              { id: '03', t: 'Instant Cash', d: 'Receive your payment via cash or bank transfer.' }
            ].map((item) => (
              <motion.div key={item.id} className={styles.processCard} variants={fadeInUp}>
                <div className={styles.cardNumber}>{item.id}</div>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GoldCashFullPage;