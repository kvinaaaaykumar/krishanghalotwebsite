import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import img1 from "../assets/gallary/1.jpg";
import img2 from "../assets/gallary/2.jpg";
import img3 from "../assets/gallary/3.jpg";
import img4 from "../assets/gallary/4.jpg";
import img5 from "../assets/gallary/5.jpg";
import img6 from "../assets/gallary/6.jpg";
import img7 from "../assets/gallary/7.jpg";
import img8 from "../assets/gallary/8.jpg";
import img9 from "../assets/gallary/9.jpg";
import img10 from "../assets/gallary/10.jpg";
import img11 from "../assets/gallary/11.jpg";
import img12 from "../assets/gallary/12.jpg";
import img13 from "../assets/gallary/13.jpg";
import img14 from "../assets/gallary/14.jpg";
import img15 from "../assets/gallary/15.jpg";
import img16 from "../assets/gallary/16.jpg";
import img17 from "../assets/gallary/17.jpg";
import img18 from "../assets/gallary/18.jpg";
import img19 from "../assets/gallary/19.jpg";
import img20 from "../assets/gallary/20.jpg";
import img21 from "../assets/gallary/21.jpg";
import img22 from "../assets/gallary/22.jpg";
import img23 from "../assets/gallary/23.jpg";
import img24 from "../assets/gallary/24.jpg";
import img25 from "../assets/gallary/25.jpg";
import img26 from "../assets/gallary/26.jpg";
import img27 from "../assets/gallary/27.jpg";
import img28 from "../assets/gallary/28.jpg";
import img29 from "../assets/gallary/29.jpg";
import img30 from "../assets/gallary/30.jpg";
import img31 from "../assets/gallary/31.jpg";
import img32 from "../assets/gallary/32.jpg";
import img33 from "../assets/gallary/33.jpg";
import img34 from "../assets/gallary/34.jpg";
import img35 from "../assets/gallary/35.jpg";
import img36 from "../assets/gallary/36.jpg";
import img37 from "../assets/gallary/37.jpg";
import img38 from "../assets/gallary/38.jpg";
import img39 from "../assets/gallary/39.jpg";
import img40 from "../assets/gallary/40.jpg";
import img41 from "../assets/gallary/41.jpg";
import img42 from "../assets/gallary/42.jpg";
import img43 from "../assets/gallary/43.jpg";
import img44 from "../assets/gallary/44.jpg";
import img45 from "../assets/gallary/45.jpg";
import img46 from "../assets/gallary/46.jpg";
import img47 from "../assets/gallary/47.jpg";
import img48 from "../assets/gallary/48.jpg";
import img49 from "../assets/gallary/49.jpeg";
import img50 from "../assets/gallary/50.jpeg";

function Gallary() {
  const { t } = useTranslation();

  const products = [
    { id: 1, image: img1 },
    { id: 2, image: img2 },
    { id: 3, image: img3 },
    { id: 4, image: img4 },
    { id: 5, image: img5 },
    { id: 6, image: img6 },
    { id: 7, image: img7 },
    { id: 8, image: img8 },
    { id: 9, image: img9 },
    { id: 10, image: img10 },
    { id: 11, image: img11 },
    { id: 12, image: img12 },
    { id: 13, image: img13 },
    { id: 14, image: img14 },
    { id: 15, image: img15 },
    { id: 16, image: img16 },
    { id: 17, image: img17 },
    { id: 18, image: img18 },
    { id: 19, image: img19 },
    { id: 20, image: img20 },
    { id: 21, image: img21 },
    { id: 22, image: img22 },
    { id: 23, image: img23 },
    { id: 24, image: img24 },
    { id: 25, image: img25 },
    { id: 26, image: img26 },
    { id: 27, image: img27 },
    { id: 28, image: img28 },
    { id: 29, image: img29 },
    { id: 30, image: img30 },
    { id: 31, image: img31 },
    { id: 32, image: img32 },
    { id: 33, image: img33 },
    { id: 34, image: img34 },
    { id: 35, image: img35 },
    { id: 36, image: img36 },
    { id: 37, image: img37 },
    { id: 38, image: img38 },
    { id: 39, image: img39 },
    { id: 40, image: img40 },
    { id: 41, image: img41 },
    { id: 42, image: img42 },
    { id: 43, image: img43 },
    { id: 44, image: img44 },
    { id: 45, image: img45 },
    { id: 46, image: img46 },
    { id: 47, image: img47 },
    { id: 48, image: img48 },
    { id: 49, image: img49 },
    { id: 50, image: img50 },
  ];

  return (
    <div>
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            {t("nav3")}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map((product) => (
              <div className="group relative" key={product.id}>
                {/* Image container */}
                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-80 lg:h-80 transition-opacity duration-300">
                  <Link to={"/GalleryPage"}>
                    <img
                      className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                      src={product.image}
                      alt=""
                    />
                  </Link>
                </div>
             
                {/* Button container for Phone */}
                <div className="flex justify-center items-center mt-6 gap-6">
                  {/* Phone call button */}
                  <div className="btn flex items-center gap-2 px-5 py-3 hover:bg-[#d96036] bg-[#ff7e54] text-white rounded-md transition-all duration-300">
                    <i className="fas fa-phone-alt"></i>{" "}
                    {/* Font Awesome Phone Icon */}
                    <a href="tel:+919311870970" className="text-white">
                      {t("nav5")} {/* Button 1 Text */}
                    </a>
                  </div>
                </div>

                {/* Button container for WhatsApp */}
                <div className="flex justify-center items-center mt-4 gap-6">
                  {/* WhatsApp button */}
                  <div className="btn flex items-center gap-2 px-5 py-3 hover:bg-[#d96036] bg-[#ff7e54] text-white rounded-md transition-all duration-300">
                    <i className="fab fa-whatsapp"></i> {/* WhatsApp Icon */}
                    <a
                      href={`https://wa.me/919311870970?text=${encodeURIComponent(
                        "नमस्ते! मैंने आपकी वेबसाइट देखी और आपसे संपर्क करना चाहता हूँ।" 
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white"
                    >
                      {t("nav5")}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Gallary;
