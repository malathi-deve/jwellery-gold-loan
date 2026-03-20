import { FC, ReactNode } from "react";
import { motion, Variants } from "framer-motion";
import { FaCoins, FaChartLine, FaWallet, FaShieldAlt } from "react-icons/fa";
import style from "./index.module.scss";

interface ServiceItem {
  icon: ReactNode;
  title: string;
  desc: string;
  link: string;
}

const SERVICES: ServiceItem[] = [
  {
    icon: <FaCoins />,
    title: "Digital Gold",
    desc: "Buy and sell gold instantly with secure digital storage. Start your journey with as little as ₹10.",
    link: "Explore Now",
  },
  {
    icon: <FaChartLine />,
    title: "Gold Investments",
    desc: "Track market trends and grow your wealth through our expert gold investment planning tools.",
    link: "Start Investing",
  },
  {
    icon: <FaWallet />,
    title: "Gold Wallet",
    desc: "Store your gold safely in a digital vault. Access or sell your holdings anytime, anywhere.",
    link: "Open Wallet",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Storage",
    desc: "Your assets are protected with 100% insured bank-level security and transparent audits.",
    link: "View Security",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Services: FC = () => {
  return (
    <section className={style.stServSection}>
      <div className={style.stServInner}>
        
        <motion.div
          className={style.stSectionHeader}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.span className={style.stSectionLabel} variants={fadeUp}>
            Our Premium Services
          </motion.span>

          <motion.h2 className={style.stSectionTitle} variants={fadeUp}>
            Everything Gold, <em>Simplified</em>
          </motion.h2>

          <motion.p className={style.stSectionDesc} variants={fadeUp}>
            Experience a complete gold financial ecosystem designed for modern India. Fast, secure, and purely digital.
          </motion.p>
        </motion.div>

        <div className={style.stServGrid}>
          {SERVICES.map((svc, i) => (
            <motion.div
              key={i}
              className={style.stGoldFeatureCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className={style.stServIconWrap}>
                {svc.icon}
              </div>

              <div className={style.stServContent}>
                <h3 className={style.stServTitle}>{svc.title}</h3>
                <p className={style.stServDesc}>{svc.desc}</p>

                <div className={style.stServLink}>
                  {svc.link} <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;