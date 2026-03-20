import './App.css'
import Navbar from './navbar'
import GoldHeroSection from './hero'
import WhyChooseUs from './why-choose-us'
import HowItWorks from './how-its-work'
import TodayGoldRates from './today-gold-rate'
import CustomerReviews from './customer-reviews'
import UrgentCTA from './urgent'
import GoldFooter from './footer'
import ContactSection from './form'
import ThankYouPage from './thankyou-page'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Services from './services'

function HomePage() {
  return (
    <>
      <Navbar />
      <GoldHeroSection />
      <WhyChooseUs />
      <HowItWorks />
      <TodayGoldRates />
      <CustomerReviews />
      <UrgentCTA />
      <Services/>
      <ContactSection />
      <GoldFooter />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/thankyou" element={<ThankYouPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App