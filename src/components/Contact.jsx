import React from 'react'
import { useTranslation } from 'react-i18next';
import { FaInstagram } from 'react-icons/fa';



function Contact() {
  const { t, } = useTranslation();

  return (
    <div>
        <>
 
 
 
 <div className="container-xxl pb-5 bg-white" id="contact">
   <div className="container py-5">
     <div className="row g-5 mb-5 wow fadeInUp" data-wow-delay="0.1s"></div>
     <div className="row g-5">
       <div className="col-lg-5 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
         <p className="mb-2 pt-1"> {t('a7')} </p>
         <h3 className="fw-bold">{t('a8')}</h3>
         <hr className="w-100" />
         <p className="mb-2 pt-1">{t('a9')}</p>
         <h3 className="fw-bold"><a href="tel:+91 92122 68867">+92122 68867</a></h3>
         <hr className="w-100" />
         <p className="mb-2 pt-1">{t('a10')}</p>
         <h3 className="fw-bold"><a href="mailto:k.gahlot.bjp@gmail.com">k.gahlot.bjp@gmail.com</a></h3>
         <hr className="w-100" />
         <p className="mb-2 pt-1">{t('a11')}</p>
         <div className="d-flex pt-2">
           <a className="btn btn-square btn-primary border border-non hover:bg-[#e6704a] bg-[#ff7e54] me-2" href="https://www.facebook.com/krishangahlot">
             <i className="fab fa-facebook-f" />
           </a>
           <a className="btn btn-square btn-primary border hover:bg-[#e6704a] bg-[#ff7e54] me-2" href="https://x.com/i/flow/login?redirect_after_login=%2FKrishanGahlot_">
             <i className="fab fa-twitter" />
           </a>

           <a className="btn btn-square btn-primary border border-non hover:bg-[#e6704a] bg-[#ff7e54] me-2" href="https://www.instagram.com/kgahlotbjp/?igsh=MWRlMXVnbG83ZDJqbA%3D%3D">
             <FaInstagram />
           </a>
           
           <a className="btn btn-square btn-primary border border-non hover:bg-[#e6704a] bg-[#ff7e54] me-2" href="https://www.youtube.com/@krishangahlot9355">
             <i className="fab fa-youtube" />
           </a>
          
         </div>
       </div>
       <div className="col-lg-7 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
         <p className="mb-4">
         {t('a12')}
         {/* Get in touch with us for any inquiries, support, feedback, or collaboration opportunities. We're here to assist you!           */}
         </p>
         <form>
           <div className="row g-3">
             <div className="col-md-6 ">
               <div className="form-floating ">
                 <input
                   type="text"
                   className="form-control"
                   id="name"
                   placeholder="Your Name"
                 />
                 <label htmlFor="name">{t('a13')}</label>
               </div>
             </div>
             <div className="col-md-6">
               <div className="form-floating">
                 <input
                   type="email"
                   className="form-control"
                   id="email"
                   placeholder="Your Email"
                 />
                 <label htmlFor="email">{t('a14')}</label>
               </div>
             </div>
             <div className="col-12">
               <div className="form-floating">
                 <input
                   type="text"
                   className="form-control"
                   id="subject"
                   placeholder="Subject"
                 />
                 <label htmlFor="subject">{t('a15')}</label>
               </div>
             </div>
             <div className="col-12">
               <div className="form-floating">
                 <textarea
                   className="form-control"
                   placeholder="Leave a message here"
                   id="message"
                   style={{ height: 100 }}
                   defaultValue={""}
                 />
                 <label htmlFor="message">{t('a16')}</label>
               </div>
             </div>
             <div className="col-12">
               <button className="btn border border-non hover:bg-[#e6704a] bg-[#ff7e54] text-white py-3 px-5" type="submit">
               <a href="mailto:k.gahlot.bjp@gmail.com" className='text-white'>{t('a17')}</a>
               </button>
             </div>
           </div>
         </form>
       </div>
     </div>
   </div>
 </div>
 
 
 {/* JavaScript Libraries */}
 {/* Template Javascript */}
</>
    </div>
  )
}

export default Contact