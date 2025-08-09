// Footer.js
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaChevronRight, FaArrowCircleUp } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import img1 from "../assets/fotter/25.jpg"
import img2 from "../assets/fotter/28.jpg"
import img3 from "../assets/fotter/32.jpg"
import img4 from "../assets/fotter/36.jpg"
import img5 from "../assets/fotter/45.jpg"
import img6 from "../assets/fotter/49.jpeg"



const Footer = () => {
  const { t, } = useTranslation();

  return (
    <footer className="bg-[#ff7e54] hover:bg-[#e6704a] text-white py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="about-us" data-aos="fade-right" data-aos-delay="200">
          <h2 className="text-xl font-bold mb-4">{t('a18')}</h2>
          <p>{t('9')}</p>
        </div>
        <div className="newsletter" data-aos="fade-right" data-aos-delay="200">
          <h2 className="text-xl font-bold mb-4">{t('a19')}</h2>
          <p>{t('a20')}</p>
          <div className="form-element flex items-center mt-4">
            <input type="text" placeholder={t('a14')} className="p-2 w-full text-black" />
            <span className="bg-[#ff7e54] border rounded-md p-2"><a href="mailto:k.gahlot.bjp@gmail.com" className='text-white'><FaChevronRight /></a></span>
          </div>
        </div>
        <div className="instagram" data-aos="fade-left" data-aos-delay="200">
          <h2 className="text-xl font-bold mb-4">{t('a21')}</h2>
          <div className="flex flex-wrap -mx-1">
            
             <img src={img1} alt="insta1" className="w-1/3 p-1" />
             <img src={img2} alt="insta1" className="w-1/3 p-1" />
             <img src={img3} alt="insta1" className="w-1/3 p-1" />
             <img src={img4} alt="insta1" className="w-1/3 p-1" />
             <img src={img5} alt="insta1" className="w-1/3 p-1" />
             <img src={img6} alt="insta1" className="w-1/3 p-1" />
           
      
            </div>
        </div>
        <div className="follow" data-aos="fade-left" data-aos-delay="200">
          <h2 className="text-xl font-bold mb-4">{t('a22')}</h2>
          <p>{t('a23')}</p>
          <div className="flex space-x-4 mt-4">
            <a href="https://www.facebook.com/krishangahlot"><FaFacebookF className="text-2xl cursor-pointer hover:text-gray-400" /></a>
            <a href="https://x.com/i/flow/login?redirect_after_login=%2FKrishanGahlot_"><FaTwitter className="text-2xl cursor-pointer hover:text-gray-400" /></a>
            <a href="https://www.instagram.com/kgahlotbjp/?igsh=MWRlMXVnbG83ZDJqbA%3D%3D"><FaInstagram className="text-2xl cursor-pointer hover:text-gray-400" /></a>
            <a href="https://www.youtube.com/@krishangahlot9355"><FaYoutube className="text-2xl cursor-pointer hover:text-gray-400" /></a>
          </div>
        </div>
      </div>
      <div className="rights flex justify-center items-center mt-10">
        <h4 className="text-black font-bold text-center">
        
        {t('a24')}
        </h4>
      </div>

      <a href="#" className="btn hover:bg-[#e6704a] border  bg-[#ff7e54] text-white btn-lg  btn-lg-square back-to-top">
   <i className="bi bi-arrow-up" />
 </a>
      <div>

          
      </div>
    </footer>
  );
};

export default Footer;
