import React from 'react'
import { useTranslation } from 'react-i18next';



function Community() {
  const { t, } = useTranslation();

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] opacity-20" />
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <figure className="mt-10">
        <figcaption className="mt-10">
            <img
              className="mx-auto h-10 w-10 rounded-full"
              src="https://scontent.fdel11-2.fna.fbcdn.net/v/t1.6435-1/51150896_2169514859777995_6614177901296222208_n.jpg?stp=dst-jpg_p200x200&_nc_cat=106&ccb=1-7&_nc_sid=5f2048&_nc_ohc=d2MrJri6edkQ7kNvgE_OPRt&_nc_ht=scontent.fdel11-2.fna&oh=00_AYB0fEKH-c2GmvLz29Y2ga6U7mTGsl1BYNGykh6i0is3Sw&oe=6697C87D"
              alt=""
            />
            <div className="mt-4 flex items-center justify-center space-x-3 text-base">
              <div className="font-semibold text-gray-900">{t('a5')}</div>
              <svg viewBox="0 0 2 2" width={3} height={3} aria-hidden="true" className="fill-gray-900">
                <circle cx={1} cy={1} r={1} />
              </svg>
              {/* <div className="text-gray-600">CEO of Workcation</div> */}
            </div>
          </figcaption> <br />
          <blockquote className="text-center sm:text-base md:text-2xl lg:text-2xl font-semibold leading-8 text-gray-900 sm:text-2xl sm:leading-9">
            <p>
            {t('a6')}  {/* “I am honored to extend my heartfelt support for Krishan Gahlot from the BJP. Their unwavering dedication to the betterment of our community is truly commendable. With a visionary approach and tireless efforts, Krishan Gahlot has championed numerous initiatives that have significantly improved our infrastructure, education, and healthcare services. Their commitment to transparency, integrity, and inclusive growth has earned them the trust and respect of countless citizens. Under their leadership, we have seen remarkable progress and development. I firmly believe that Krishan Gahlot will continue to lead us towards a brighter and more prosperous future for all.” */}
            </p>
          </blockquote>
          
        </figure>
      </div>
    
    </section>
    </div>
  )
}

export default Community