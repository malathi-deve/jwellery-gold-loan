import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import style from './index.module.scss';

const ThankYouPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className={style.tyWrapper}>
            <motion.div 
                className={style.tyCard}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className={style.iconCircle}>
                    <motion.i 
                        className="fas fa-check"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    />
                </div>

                <h1 className={style.tyTitle}>Thank You!</h1>

                <p className={style.tyMessage}>
                    Your request has been successfully submitted.
                </p>

                <p className={style.tySubMessage}>
                    Our gold specialist will contact you within 
                    <strong> 30 minutes </strong> to provide the best price 
                    and guide you through the instant cash process.
                </p>
                <div className={style.detailsBox}>
                    <div className={style.detailRow}>
                        <span>Request Status</span>
                        <span className={`${style.statusTag} ${style.success}`}>
                            Submitted Successfully
                        </span>
                    </div>

                    <div className={style.detailRow}>
                        <span>Expected Call Time</span>
                        <span className={style.bold}>Within 30 Minutes</span>
                    </div>
                </div>

                <div className={style.tyBtnGroup}>
                    <button 
                        className={style.stPrimaryBtn}
                        onClick={() => navigate('/')}
                    >
                        Back to Home
                    </button>

                    <button 
                        className={style.stSecondaryBtn}
                        onClick={() => window.location.href = "tel:+919999999999"}
                    >
                        Call Us Now
                    </button>
                </div>

                <p className={style.supportText}>
                    Need urgent assistance? <a href="tel:+919999999999">Call our support team</a>
                </p>

            </motion.div>
            <div className={style.bgGlow}></div>
        </div>
    );
};

export default ThankYouPage;