import { Route, Routes } from 'react-router-dom'
import Footer from './layout/Footer'
import Header from './layout/Header'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/home/Home'
import Services from './pages/Services'
import TourPackages from './pages/TourPackages'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/tour-packages" element={<TourPackages />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
