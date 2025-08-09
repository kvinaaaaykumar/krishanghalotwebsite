import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import AboutPage from './pages/AboutPage';
import GallaryPage from './pages/GallaryPage';
import CommunityPage from './pages/CommunityPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Community from './pages/Community';


function App() {
  return (
    <>
     <BrowserRouter>
        <Navbar /> 
        <Routes> 
            <Route path="/" element={<HomePage />} />
            <Route path="/AboutPage" element={<AboutPage />} />
            <Route path="/GalleryPage" element={<GallaryPage />} />
            <Route path="/CommunityPage" element={<CommunityPage />} />
            <Route path="/ContactPage" element={<ContactPage />} />
            <Route path="/ContactPage" element={<Navbar />} />
            <Route path="/Community" element={<Community />} />

            
        </Routes>
        <Footer />
      </BrowserRouter>
    </>

  );
}

export default App;
