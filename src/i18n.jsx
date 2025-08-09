import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  hi: {
    translation: {
      "welcome1": "Welcome to React",
      "toggleLanguage": "हिंदी",
      "name": "Krishan Gahlot",
      "nav1": "Home",
      "nav2": "About",
      "nav3": "Gallery",
      "nav4": "Community",
      "nav5": "Contact",
      "6": "*Ex. Councillor Nawada 2017-2022,",
      "7": "MLA Candidate BJP @ 2020 Uttam Nagar,",
      "8": "*Ex. District President BJP",
      "9": "Krishan Gahlot, a committed BJP leader, tirelessly serves the community. He champions social justice and welfare, reflecting his dedication to societal progress through public service.",
      "year": "Years",
      "a1": "Krishan Gahlot BJP",
      "a2": "The slogan of the Bharatiya Janata Party is 'Empowering India's Tomorrow.' We believe it is our duty to strengthen the prosperity and security of the nation. Inspired by our commitment to development, society, and support, we strive forward. We are a resilient, courageous, and dedicated team fully committed to national welfare. Bharatiya Janata Party: Advancing while realizing the dreams of the nation.",
      "a3": "Unity, Development for All, Trust for All. The Bharatiya Janata Party is a platform dedicated to everyone. We pledge to empower society through development. Our focus is on progress, security, and cooperation. We are a strong, committed team working towards prosperity for every individual in the nation. Bharatiya Janata Party: Walking together, growing together, building together.",
      "a4": "Read More",
      "a5": "Sunny Vashisht",
      "a6": "I am honored to extend my heartfelt support for Krishan Gahlot from the BJP. Their unwavering dedication to the betterment of our community is truly commendable. With a visionary approach and tireless efforts, Krishan Gahlot has championed numerous initiatives that have significantly improved our infrastructure, education, and healthcare services. Their commitment to transparency, integrity, and inclusive growth has earned them the trust and respect of countless citizens. Under their leadership, we have seen remarkable progress and development. I firmly believe that Krishan Gahlot will continue to lead us towards a brighter and more prosperous future for all.",
      "a7": "Office Address:",
      "a8": "New Delhi, India",
      "a9": "Call me:",
      "a10": "Mail me:",
      "a11": "Follow me: ",
      "a12": "Get in touch with us for any inquiries, support, feedback, or collaboration opportunities. We're here to assist you!",
      "a13": "Your Name",
      "a14": "Your Email ",
      "a15": "Subject",
      "a16": "Please get in touch with us for any questions, support, feedback, or collaboration opportunities. We are here to assist you!",
      "a17": "Send Message ",
      "a18": "About Us",
      "a19": "Contact us",
      "a20": "Stay updated with our latest information to contact us.",
      "a21": "Facebook",
      "a22": "Follow us",
      "a23": "Join us, become more engaging on social media.",
      "a24": "Copyright © 2010-2024, All Rights Reserved by Krishan Gahlot & POWERED BY CARTIVEIDEAZ WORLD PVT LTD",
      "10": "",
      "10": "",
      "10": "",
      "10": "",
      
    }
  },
  en: {
    translation: {
      "welcome1": "React में आपका स्वागत है",
      "toggleLanguage": "English",
      "name": "कृष्ण गहलोत",
      "nav1": "होम",
      "nav2": "हमारे बारे में",
      "nav3": "गैलरी",
      "nav4": "कम्युनिटी",
      "nav5": "संपर्क",
      "6": "*पूर्व पार्षद नवादा 2017-2022",
      "7": "*विधायक प्रत्याशी भाजपा @ 2020 उत्तम नगर,",
      "8": "*पूर्व जिला अध्यक्ष भाजपा",
      "9": "कृष्ण गहलोत, एक समर्पित भाजपा नेता हैं, जो अथक रूप से समुदाय की सेवा करते हैं। वे सामाजिक न्याय और कल्याण के हिमायती हैं, जो सार्वजनिक सेवा के माध्यम से सामाजिक प्रगति के प्रति उनके समर्पण को दर्शाता है।",
      "year": "वर्ष",
      "a1": "कृष्ण गहलोत भाजपा",
      "a2": "भारतीय जनता पार्टी का नारा 'भारत के भविष्य को सशक्त बनाते हुए'। हम विश्वास रखते हैं कि देश की समृद्धि और सुरक्षा को मजबूती देना हमारा कर्तव्य है। विकास, समाज, और समर्थन की दिशा में हम अपने कामों से प्रेरित हैं। हम एक संघर्षी, साहसी, और समर्पित दल हैं जो राष्ट्रीय हित के लिए पूरी तरह से समर्पित है। भारतीय जनता पार्टी: आगे बढ़ते हुए, देश के सपनों को साकार करते हुए।",
      "a3": "सबका साथ, सबका विकास, सबका विश्वास। भारतीय जनता पार्टी एक ऐसा मंच है जो सबके लिए समर्पित है। हम विकास के माध्यम से समाज को सशक्त बनाने का संकल्प लेते हैं। हमारा ध्यान विकास, सुरक्षा और सहयोग की ओर है। हम एक मजबूत, निष्ठावान और समर्पित दल हैं जो देश के हर व्यक्ति के लिए समृद्धि की दिशा में काम करता है। भारतीय जनता पार्टी: साथ चलें, साथ बढ़ें, साथ निर्माण करें।",
      "a4": "अधिक जाने ",
      "a5": "सनी वशिष्ठ",
      "a6": "मुझे गर्व है कि मैं भाजपा के कृष्ण गहलोत के पक्ष में अपना गहरा समर्थन दे रहा हूं। उनका समुदाय के उत्थान के प्रति अडिग निष्ठा सचमुच प्रशंसनीय है। एक दृष्टिकोणी दृष्टिकोण और अथक प्रयासों के साथ, कृष्ण गहलोत ने कई पहलुओं का चैंपियन बना है जिनसे हमारे बुनियादी ढांचे, शिक्षा और स्वास्थ्य सेवाएं सुधारी गई हैं। उनका पारदर्शिता, ईमानदारी और समावेशी विकास के प्रति समर्पण ने उन्हें अनगिनत नागरिकों के विश्वास और सम्मान हासिल किया है। उनके नेतृत्व में, हमने अद्वितीय प्रगति और विकास देखा है। मैं मजबूती से विश्वास करता हूं कि कृष्ण गहलोत हमें सभी के लिए एक उज्जवल और समृद्ध भविष्य की ओर ले जाएंगे।",
      "a7": "कार्यालय का पता:",
      "a8": "नई दिल्ली, भारत",
      "a9": "संपर्क करें",
      "a10": "ई-मेल करें",
      "a11": "हमारे साथ जुड़ें",
      "a12": "हमसे संपर्क करें यदि आपके पास किसी प्रश्न, समर्थन, प्रतिक्रिया या सहयोग के अवसर के बारे में कोई पूछताछ हो। हम आपकी सहायता के लिए यहाँ हैं!",
      "a13": "आपका नाम",
      "a14": "ई-मेल",
      "a15": "विषय",
      "a16": "हमसे संपर्क करें आपके किसी भी प्रश्न, समर्थन, प्रतिक्रिया या सहयोग के लिए। हम आपकी मदद के लिए यहाँ हैं!",
      "a17": "संदेश भेजें",
      "a18": "हमारे बारे में",
      "a19": "हमसे संपर्क करें",
      "a20": "हमारे साथ संपर्क में रहने के लिए हमारे नवीनतम अपडेट के साथ अपडेट रहें।",
      "a21": "फेसबुक",
      "a22": "हमारे साथ जुड़ें",
      "a23": "हमारे साथ जुड़ें, सोशल मीडिया पर और अधिक आकर्षक बनें।",
      "a24": "कॉपीराइट © 2010-2024, सभी अधिकार सुरक्षित कृष्ण गहलोत द्वारा & पावर्ड बाय कार्टिवीडीज़ वर्ल्ड प्रा. लि.",
      "10": "",
      "10": "",
      "10": "",
      "10": "",
      "10": "",


      
      
    }
  }
};

i18n
  .use(initReactI18next) 
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;