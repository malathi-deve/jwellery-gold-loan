import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import style from './index.module.scss';

const CustomerReviews: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const reviews = [
    {
      name: 'Priya Sharma',
      location: 'Chennai',
      initial: 'P',
      rating: 5,
      text: '"Best rates in the city! They tested my jewelry right in front of me and explained everything. Got instant cash within 10 minutes."',
    },
    {
      name: 'Rajesh Kumar',
      location: 'Coimbatore',
      initial: 'R',
      rating: 5,
      text: '"Very professional and trustworthy. I compared rates with 5 other shops, they offered the best price. Highly recommended!"',
    },
    {
      name: 'Anitha Murugan',
      location: 'Madurai',
      initial: 'A',
      rating: 5,
      text: '"Needed urgent cash for medical expenses. They understood my situation and processed everything quickly. Thank you so much!"',
    },
  ];

  return (
    <section className={`${style.stReviewsWrapper}`} id='reviews'>
      <div className={`${style.stHeader}`} data-aos="fade-up">
        <h2 className={`${style.stTitle}`}>
          Trusted by <span className={`${style.stHighlight}`}>10,000+</span> Happy Customers
        </h2>
        <p className={`${style.stSubtitle}`}>Real stories from real customers who chose us</p>
      </div>

      <div className={`${style.stReviewsGrid}`}>
        {reviews.map((review, index) => (
          <div 
            key={index} 
            className={`${style.stReviewCard}`}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className={`${style.stStars}`}>
              {[...Array(review.rating)].map((_, i) => (
                <span key={i} className={`${style.stStar}`}>★</span>
              ))}
            </div>

            <p className={`${style.stReviewText}`}>{review.text}</p>
                        <div className={`${style.stUserProfile}`}>
              <div className={`${style.stAvatar}`}>
                {review.initial}
              </div>
              <div className={`${style.stUserInfo}`}>
                <h4 className={`${style.stUserName}`}>{review.name}</h4>
                <p className={`${style.stUserLoc}`}>{review.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;