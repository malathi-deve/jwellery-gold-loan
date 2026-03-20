import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';

const TodayGoldRates: React.FC = () => {
  // 1. Initial State: LocalStorage-ல் டேட்டா இருந்தால் எடுக்கும், இல்லையென்றால் டீஃபால்ட் காட்டும்.
  const getInitialRates = () => {
    const saved = localStorage.getItem('goldRatesData');
    if (saved) return JSON.parse(saved);
    return [
      { karat: '22K', title: '22 Karat Gold', price: 5814 },
      { karat: '24K', title: '24 Karat Gold', price: 6359 }
    ];
  };

  const [goldData, setGoldData] = useState(getInitialRates);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  // Input fields-க்கான தற்காலிக ஸ்டேட்கள்
  const [tempPrice22, setTempPrice22] = useState(goldData[0].price);
  const [tempPrice24, setTempPrice24] = useState(goldData[1].price);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // விலையை அப்டேட் செய்யும் ஃபங்ஷன்
  const handleUpdate = () => {
    const updatedData = [
      { ...goldData[0], price: Number(tempPrice22) },
      { ...goldData[1], price: Number(tempPrice24) }
    ];
    setGoldData(updatedData);
    localStorage.setItem('goldRatesData', JSON.stringify(updatedData));
    setIsAdminOpen(false);
    alert("Success! Today's Gold Rates Updated.");
  };

  return (
    <section className={style.stRatesWrapper} id='rates'>
      <div className={style.stHeader} data-aos="fade-up">
        <h2 className={style.stTitle}>
          Today's <span className={style.stHighlight}>Gold Rates</span>
        </h2>
        <p>Live Market Price in Chennai - Updated Just Now</p>
      </div>

      <div className={style.stRatesGrid}>
        {goldData.map((item: any, index: number) => (
          <div 
            key={index} 
            className={style.stRateItem} 
            data-aos="zoom-in" 
            data-aos-delay={index * 200}
          >
            <div className={style.stKaratBadge}>{item.karat}</div>
            <h3 className={style.stKaratTitle}>{item.title}</h3>
            
            <div className={style.stPriceValue}>
              <span className={style.stSymbol}>₹</span>
              {item.price.toLocaleString('en-IN')}
            </div>
            <span className={style.stUnit}>per 1 gram</span>
          </div>
        ))}
      </div>

      {/* --- Admin Control Section --- */}
      <div data-aos="fade-up">
        <button 
          className={style.stToggleAdmin} 
          onClick={() => setIsAdminOpen(!isAdminOpen)}
        >
          {isAdminOpen ? "Close Settings ✖" : "⚙ Update Today's Price"}
        </button>

        {isAdminOpen && (
          <div className={style.stAdminPanel}>
            <h4>Admin Control Panel</h4>
            <div className={style.stInputGroup}>
              <div>
                <label>Set 22K Price (₹):</label>
                <input 
                  type="number" 
                  value={tempPrice22} 
                  onChange={(e) => setTempPrice22(e.target.value)}
                  placeholder="Enter 22k price"
                />
              </div>
              <div>
                <label>Set 24K Price (₹):</label>
                <input 
                  type="number" 
                  value={tempPrice24} 
                  onChange={(e) => setTempPrice24(e.target.value)}
                  placeholder="Enter 24k price"
                />
              </div>
            </div>
            <button className={style.stUpdateBtn} onClick={handleUpdate}>
              Publish New Rates
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TodayGoldRates;