// // // import React, { useEffect } from 'react';
// // // import AOS from 'aos';
// // // import 'aos/dist/aos.css';
// // // import style from './index.module.scss';
// // // import { motion, Variants } from 'framer-motion';

// // // const GoldHeroSection: React.FC = () => {
// // //     useEffect(() => {
// // //         AOS.init({ duration: 1000, once: true });
// // //     }, []);

// // //     // Static rate values as shown in image
// // //     const rates = {
// // //         gold22k: 5831,
// // //         gold24k: 6376,
// // //     };
// // //     const shimmerVariants: Variants = {
// // //         shimmer: {
// // //             backgroundPosition: ['-200% 0', '200% 0'],
// // //             transition: {
// // //                 duration: 3, // வேகம் (3 வினாடி)
// // //                 repeat: Infinity,
// // //                 ease: "linear",
// // //             },
// // //         },
// // //     };
// // //     return (
// // //         <section className={`${style.stHeroWrapper}`}>
// // //             <div className={`${style.stContainer}`}>

// // //                 {/* Left Content Column */}
// // //                 <div className={`${style.stContentCol}`} data-aos="fade-right">
// // //                     <h1 className={style.stHeroTitle}>
// // //                         Into <br />
// // //                         <motion.span
// // //                             className={style.stGoldHighlight}
// // //                             variants={shimmerVariants} // இங்குதான் கனெக்ட் செய்கிறோம்
// // //                             animate="shimmer"
// // //                         >
// // //                             Instant Cash
// // //                         </motion.span>
// // //                     </h1>
// // //                     <p className={`${style.stHeroDesc}`}>
// // //                         Get the best value for your gold with live market rates. Fast,
// // //                         secure, and transparent service trusted by thousands.
// // //                     </p>
// // //                     <div className={`${style.stRateCardsGroup}`}>
// // //                         {/* 22K Gold Card */}
// // //                         <div className={`${style.stRateCard}`} data-aos="zoom-in" data-aos-delay="200">
// // //                             <span className={`${style.stKaratLabel}`}>22K GOLD</span>
// // //                             <h2 className={`${style.stRateValue}`}>
// // //                                 <span className={`${style.stCurrency}`}>₹</span>
// // //                                 {rates.gold22k.toLocaleString('en-IN')}
// // //                             </h2>
// // //                             <span className={`${style.stUnit}`}>per gram</span>
// // //                         </div>

// // //                         {/* 24K Gold Card */}
// // //                         <div className={`${style.stRateCard} ${style.stActiveCard}`} data-aos="zoom-in" data-aos-delay="400">
// // //                             <span className={`${style.stKaratLabel}`}>24K GOLD</span>
// // //                             <h2 className={`${style.stRateValue}`}>
// // //                                 <span className={`${style.stCurrency}`}>₹</span>
// // //                                 {rates.gold24k.toLocaleString('en-IN')}
// // //                             </h2>
// // //                             <span className={`${style.stUnit}`}>per gram</span>
// // //                         </div>
// // //                     </div>

// // //                     <div className={`${style.stLastUpdate}`}>
// // //                         <i className="far fa-clock"></i> Updated Live with Market Rate
// // //                     </div>

// // //                     {/* Call-to-Action Buttons */}
// // //                     <div className={`${style.stBtnGroup}`}>
// // //                         <button className={`${style.stPrimaryBtn}`}>Check Today's Gold Rate</button>
// // //                         <button className={`${style.stSecondaryBtn}`}>Get Instant Cash Now</button>
// // //                     </div>
// // //                 </div>

// // //                 <div className={`${style.stGraphicCol}`} data-aos="fade-left" data-aos-delay="300">
// // //                     <div className={`${style.stCircularFrame}`}>
// // //                         {/* <div className={`${style.stInnerCircle}`}></div>
// // //                         <div className={`${style.stKaratDot} ${style.stDotTop}`}></div>
// // //                         <div className={`${style.stKaratDot} ${style.stDotRight}`}></div>
// // //                         <div className={`${style.stKaratDot} ${style.stDotBottom}`}></div>
// // //                         <div className={`${style.stKaratDot} ${style.stDotLeft}`}></div>
// // //                         <div className={`${style.stFloatingLabel}`} data-aos="fade" data-aos-delay="600">24K</div> */}
// // //                         <img src="c:\Users\user\Pictures\orange\590b4f88-06d4-43e9-99db-3607139af35f.jfif" alt="" />
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </section>
// // //     );
// // // };

// // // export default GoldHeroSection;
// // import React, { useEffect } from 'react';
// // import AOS from 'aos';
// // import 'aos/dist/aos.css';
// // import style from './index.module.scss';
// // import { motion, Variants } from 'framer-motion';

// // // படத்தின் ஃபைல் நேம் "590b4f88-06d4-43e9-99db-3607139af35f.jfif" 
// // // என்பதைச் சரிபார்த்துக் கொள்ளவும்.
// // // படத்தைக் கையாள, அதை கோப்பிலேயே சேமிக்க வேண்டும். 
// // // உதாரணமாக, `assets` ஃபோல்டரில் `golden-glow.jfif` என்ற பெயரில் சேமிக்கலாம்.
// // // import goldenGlowImage from './assets/golden-glow.jfif'; 

// // const GoldHeroSection: React.FC = () => {
// //     useEffect(() => {
// //         AOS.init({ duration: 1000, once: true });
// //     }, []);

// //     // Static rate values as shown in image
// //     const rates = {
// //         gold22k: 5831,
// //         gold24k: 6376,
// //     };
// //     const shimmerVariants: Variants = {
// //         shimmer: {
// //             backgroundPosition: ['-200% 0', '200% 0'],
// //             transition: {
// //                 duration: 3, // வேகம் (3 வினாடி)
// //                 repeat: Infinity,
// //                 ease: "linear",
// //             },
// //         },
// //     };
// //     return (
// //         <section className={`${style.stHeroWrapper}`}>
// //             <div className={`${style.stContainer}`}>

// //                 {/* Left Content Column */}
// //                 <div className={`${style.stContentCol}`} data-aos="fade-right">
// //                     <h1 className={style.stHeroTitle}>
// //                         Into <br />
// //                         <motion.span
// //                             className={style.stGoldHighlight}
// //                             variants={shimmerVariants} // இங்குதான் கனெக்ட் செய்கிறோம்
// //                             animate="shimmer"
// //                         >
// //                             Instant Cash
// //                         </motion.span>
// //                     </h1>
// //                     <p className={`${style.stHeroDesc}`}>
// //                         Get the best value for your gold with live market rates. Fast,
// //                         secure, and transparent service trusted by thousands.
// //                     </p>
// //                     <div className={`${style.stRateCardsGroup}`}>
// //                         {/* 22K Gold Card */}
// //                         <div className={`${style.stRateCard}`} data-aos="zoom-in" data-aos-delay="200">
// //                             <span className={`${style.stKaratLabel}`}>22K GOLD</span>
// //                             <h2 className={`${style.stRateValue}`}>
// //                                 <span className={`${style.stCurrency}`}>₹</span>
// //                                 {rates.gold22k.toLocaleString('en-IN')}
// //                             </h2>
// //                             <span className={`${style.stUnit}`}>per gram</span>
// //                         </div>

// //                         {/* 24K Gold Card */}
// //                         <div className={`${style.stRateCard} ${style.stActiveCard}`} data-aos="zoom-in" data-aos-delay="400">
// //                             <span className={`${style.stKaratLabel}`}>24K GOLD</span>
// //                             <h2 className={`${style.stRateValue}`}>
// //                                 <span className={`${style.stCurrency}`}>₹</span>
// //                                 {rates.gold24k.toLocaleString('en-IN')}
// //                             </h2>
// //                             <span className={`${style.stUnit}`}>per gram</span>
// //                         </div>
// //                     </div>

// //                     <div className={`${style.stLastUpdate}`}>
// //                         <i className="far fa-clock"></i> Updated Live with Market Rate
// //                     </div>

// //                     {/* Call-to-Action Buttons */}
// //                     <div className={`${style.stBtnGroup}`}>
// //                         <button className={`${style.stPrimaryBtn}`}>Check Today's Gold Rate</button>
// //                         <button className={`${style.stSecondaryBtn}`}>Get Instant Cash Now</button>
// //                     </div>
// //                 </div>

// //                <div className={style.stGraphicCol} data-aos="fade-left" data-aos-delay="300">
// //     <div className={style.stCircularFrame}>
// //         {/* நீங்கள் கொடுத்த புதிய இமேஜ் */}
// //         <img 
// //             src="/path-to-your-image/image_d7835f.jpg" 
// //             alt="Gold Hero" 
// //             className={style.stHeroImg} 
// //         />

// //         {/* படத்தில் உள்ள அந்தச் சிறிய கோல்டன் உருண்டைகள் (Dots) */}
// //         <div className={`${style.stKaratDot} ${style.stDotTop}`}></div>
// //         <div className={`${style.stKaratDot} ${style.stDotRight}`}></div>
// //         <div className={`${style.stKaratDot} ${style.stDotBottom}`}></div>
// //         <div className={`${style.stKaratDot} ${style.stDotLeft}`}></div>

// //         {/* மிதக்கும் 24K லேபிள் */}
// //         <div className={style.stFloatingLabel}>24K</div>
// //         <div className={style.stFloatingLabel} style={{top: '10%', left: 'unset', right: '-10px', bottom: 'unset'}}>K</div>
// //     </div>
// // </div>
// //             </div>
// //         </section>
// //     );
// // };

// // export default GoldHeroSection;
// import React, { useEffect } from 'react';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import style from './index.module.scss';
// import { motion, Variants } from 'framer-motion';

// const GoldHeroSection: React.FC = () => {
//     useEffect(() => {
//         AOS.init({ duration: 1000, once: true });
//     }, []);

//     const rates = {
//         gold22k: 5831,
//         gold24k: 6376,
//     };

//     const shimmerVariants: Variants = {
//         shimmer: {
//             backgroundPosition: ['-200% 0', '200% 0'],
//             transition: {
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: "linear",
//             },
//         },
//     };

//     return (
//         <section className={style.stHeroWrapper}>
//             <div className={style.stContainer}>
//                 <div className={style.stContentCol} data-aos="fade-right">
//                     <h1 className={style.stHeroTitle}>
//                         Turn Your Gold <br />
//                         <motion.span
//                             className={style.stGoldHighlight}
//                             variants={shimmerVariants}
//                             animate="shimmer"
//                         >
//                             Into Instant Cash
//                         </motion.span>
//                     </h1>
//                     <p className={style.stHeroDesc}>
//                         Get the best value for your gold with live market rates. Fast,
//                         secure, and transparent service trusted by thousands.
//                     </p>

//                     <div className={style.stRateCardsGroup}>
//                         <div className={style.stRateCard} data-aos="zoom-in" data-aos-delay="200">
//                             <span className={style.stKaratLabel}>22K GOLD</span>
//                             <h2 className={style.stRateValue}>
//                                 <span className={style.stCurrency}>₹</span>
//                                 {rates.gold22k.toLocaleString('en-IN')}
//                             </h2>
//                             <span className={style.stUnit}>per gram</span>
//                         </div>

//                         <div className={`${style.stRateCard} ${style.stActiveCard}`} data-aos="zoom-in" data-aos-delay="400">
//                             <span className={style.stKaratLabel}>24K GOLD</span>
//                             <h2 className={style.stRateValue}>
//                                 <span className={style.stCurrency}>₹</span>
//                                 {rates.gold24k.toLocaleString('en-IN')}
//                             </h2>
//                             <span className={style.stUnit}>per gram</span>
//                         </div>
//                     </div>

//                     <div className={style.stLastUpdate}>
//                         <i className="far fa-clock"></i> Updated Live with Market Rate
//                     </div>

//                     <div className={style.stBtnGroup}>
//                         <button className={style.stPrimaryBtn}>Check Today's Gold Rate</button>
//                         <button className={style.stSecondaryBtn}>Get Instant Cash Now</button>
//                     </div>
//                 </div>
//                 <div className={style.stGraphicCol} data-aos="fade-left" data-aos-delay="300">
//                     <div className={style.stCircularFrame}>
//                         <img 
//                             src="/a20f1d09-3a43-4a96-ad0e-70889222ddc5.jfif" 
//                             alt="Gold Collection" 
//                             className={style.stHeroImg} 
//                         />
//                         <div className={`${style.stKaratDot} ${style.stDotTop}`}></div>
//                         <div className={`${style.stKaratDot} ${style.stDotRight}`}></div>
//                         <div className={`${style.stKaratDot} ${style.stDotBottom}`}></div>
//                         <div className={`${style.stKaratDot} ${style.stDotLeft}`}></div>
//                         <div className={style.stFloatingLabel}>24K</div>
//                         <div className={style.stFloatingLabelK}>K</div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default GoldHeroSection;
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';
import { motion, Variants } from 'framer-motion';

const GoldHeroSection: React.FC = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const rates = {
        gold22k: 5831,
        gold24k: 6376,
    };

    const shimmerVariants: Variants = {
        shimmer: {
            backgroundPosition: ['-200% 0', '200% 0'],
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: "linear",
            },
        },
    };

    return (
        <section className={style.stHeroWrapper}>
            <div className={style.stContainer}>
                <div className={style.stContentCol} data-aos="fade-right">
                    <h1 className={style.stHeroTitle}>
                        Turn Your Gold <br />
                        <motion.span
                            className={style.stGoldHighlight}
                            variants={shimmerVariants}
                            animate="shimmer"   
                        >
                            
                            Into Instant Cash
                        </motion.span>
                    </h1>
                    <p className={style.stHeroDesc}>
                        Get the best value for your gold with live market rates. Fast,
                        secure, and transparent service trusted by thousands.
                    </p>

                    <div className={style.stRateCardsGroup}>
                        <div className={style.stRateCard} data-aos="zoom-in" data-aos-delay="200">
                            <span className={style.stKaratLabel}>22K GOLD</span>
                            <h2 className={style.stRateValue}>
                                <span className={style.stCurrency}>₹</span>
                                {rates.gold22k.toLocaleString('en-IN')}
                            </h2>
                            <span className={style.stUnit}>per gram</span>
                        </div>

                        <div className={`${style.stRateCard} ${style.stActiveCard}`} data-aos="zoom-in" data-aos-delay="400">
                            <span className={style.stKaratLabel}>24K GOLD</span>
                            <h2 className={style.stRateValue}>
                                <span className={style.stCurrency}>₹</span>
                                {rates.gold24k.toLocaleString('en-IN')}
                            </h2>
                            <span className={style.stUnit}>per gram</span>
                        </div>
                    </div>

                    <div className={style.stLastUpdate}>
                        <i className="far fa-clock" style={{ marginRight: '5px' }}></i> Updated Live with Market Rate
                    </div>

                    <div className={style.stBtnGroup}>
                        <button className={style.stPrimaryBtn}>Check Today's Gold Rate</button>
                        <button className={style.stSecondaryBtn}>Get Instant Cash Now</button>
                    </div>
                </div>

                <div className={style.stGraphicCol} data-aos="fade-left" data-aos-delay="300">
                    <div className={style.stCircularFrame}>
                        <img
                            src="/a20f1d09-3a43-4a96-ad0e-70889222ddc5.jfif"
                            alt="Gold Collection"
                            className={style.stHeroImg}
                        />
                        {/* Static Karat Dots */}
                        <div className={`${style.stKaratDot} ${style.stDotTop}`}></div>
                        <div className={`${style.stKaratDot} ${style.stDotRight}`}></div>
                        <div className={`${style.stKaratDot} ${style.stDotBottom}`}></div>
                        <div className={`${style.stKaratDot} ${style.stDotLeft}`}></div>
                        <div className={style.stFloatingLabel}>24K</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GoldHeroSection;