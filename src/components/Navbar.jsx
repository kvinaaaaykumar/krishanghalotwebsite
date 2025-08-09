import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AiOutlineMenu } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
    const [toggle, setToggle] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const { t, i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'hi' ? 'en' : 'hi';
        i18n.changeLanguage(newLang);
    };

    return (
        <>
            <div className="bg-gray-100">
                <nav className="bg-[#ff7e54] fixed hover:bg-[#e6704a] focus:ring-4 focus:ring-[#ff7e54] w-full top-0 left-0 z-50 md:p-1 md:p-4 lg:p-4">
                    <div className="container mx-auto flex justify-between items-center p-[15px] lg:p-2">
                        <div className="text-white text-xl flex items-center ">
                            <div className="flex space-x-3">
                                <Link to={'/'} className="text-white  "><img src={logo} alt="Logo" /></Link>
                                <Link to={'/'} href="#" className="text-white text-[30px] md:text-[30px] lg:text-[35px] font-bold">{t('name')}</Link>
                            </div>
                        </div>
                        <div className="md:hidden">
                            <button id="menu-btn" className="text-white focus:outline-none" onClick={toggleMobileMenu}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                                </svg>
                            </button>
                        </div>
                        <div className="hidden md:flex space-x-6 font-bold ">
                            <Link to={'/'} className="text-white hover:text-gray-300 text-lg">{t('nav1')}</Link>
                            <Link to={'/AboutPage'} className="text-white hover:text-gray-300 text-lg">{t('nav2')}</Link>
                            <Link to={"/GalleryPage"} className="text-white hover:text-gray-300 text-lg">{t('nav3')}</Link>
                            <Link to={"/Community"} className="text-white hover:text-gray-300 text-lg">{t('nav4')}</Link>
                            <Link to={"/ContactPage"} className="text-white hover:text-gray-300 text-lg">{t('nav5')}</Link>
                            <span className="cursor-pointer text-white hover:text-gray-300 text-lg" onClick={toggleLanguage}>{t('toggleLanguage')}</span>
                        </div>
                    </div>
                    <div className={`md:hidden ${mobileMenuOpen ? 'flex' : 'hidden'} w-full h-screen flex-col mt-4 space-y-4 left-0`} id="mobile-menu">
                        <Link to={'/'} className="pl-5 text-white block">{t('nav1')}</Link>
                        <Link to={'/AboutPage'} className="pl-5 text-white block">{t('nav2')}</Link>
                        <Link to={"/GalleryPage"} className="pl-5 text-white block">{t('nav3')}</Link>
                        <Link to={"/Community"} className="pl-5 text-white block">{t('nav4')}</Link>
                        <Link to={"/ContactPage"} className="pl-5 text-white block">{t('nav5')}</Link>
                        <span className="cursor-pointer pl-5 text-white block" onClick={toggleLanguage}>{t('toggleLanguage')}</span>
                    </div>
                </nav>
            </div>
        </>
    );
};

export default Navbar;
