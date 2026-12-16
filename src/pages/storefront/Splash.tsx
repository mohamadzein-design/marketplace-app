import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Splash() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  
  const [activeSlide, setActiveSlide] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  const heroSlides = [
  { id: 1, title: t('heroTitle1'), bg: 'bg-violet-50', text: 'text-violet-800', btn: t('settleInNow'), img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop' },
  { id: 2, title: t('heroTitle2'), bg: 'bg-violet-100', text: 'text-violet-900', btn: t('details'), img: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop' },
  { id: 3, title: t('heroTitle3'), bg: 'bg-violet-50', text: 'text-violet-800', btn: t('settleInNow'), img: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=600&auto=format&fit=crop' },
  { id: 4, title: t('heroTitle4'), bg: 'bg-violet-50', text: 'text-violet-800', btn: t('settleInNow'), img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop' },
];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const sellerStories = [
    { id: 1, logo: 'CAMEL CROWN', category: 'Lifestyle - Outdoor Sports', year: 'Move In In 2022', desc: 'Camel Crown is a camping equipment brand owned by Camel, and Southeast Asia is an important strategic market for the brand to go overseas.' },
    { id: 2, logo: 'SC', category: 'Fashion - Ladies Bag', year: 'Settled In 2020', desc: 'After graduating, the 24-year-old Huang Tianxiang settled in PICKPICK and became a top seller in the luggage category.' },
    { id: 3, logo: 'FOCALLURE', category: 'FMCG - Beauty And Health Care', year: 'Settled In 2017', desc: 'Focallure settled in PICKPICK in 2017. The 11.11 and 12.12 sales have continued to rank second in the sales volume.' },
    { id: 4, logo: 'MI', category: 'Electronics - Mobile Phone', year: 'Settled In 2018', desc: 'Xiaomi will exclusively launch a number of new phones on PICKPICK in 2021, becoming the number one mobile phone brand.' }
  ];

  const nextStory = () => setStoryIndex((prev) => (prev + 1 >= sellerStories.length - 1 ? 0 : prev + 1));
  const prevStory = () => setStoryIndex((prev) => (prev - 1 < 0 ? sellerStories.length - 2 : prev - 1));

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-gray-800 overflow-x-hidden">
      
      {/* 1. الهيدر */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-16 flex justify-between items-center px-4 md:px-12 shadow-sm">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          <div className="flex items-center gap-1 cursor-pointer">
            <div className="grid grid-cols-2 gap-0.5"><div className="w-1.5 h-1.5 bg-red-800"></div><div className="w-1.5 h-1.5 bg-red-800"></div><div className="w-1.5 h-1.5 bg-red-800"></div><div className="w-1.5 h-1.5 bg-red-800"></div></div>
            <span className="font-bold text-sm md:text-base">{t('frontPage')}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en')} className="p-2 bg-gray-100 rounded-md hover:bg-gray-200">
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
          </button>
          <button onClick={() => navigate('/languages')} className="bg-gradient-to-r from-[#b91c1c] to-[#1e3a8a] text-white px-4 py-2 rounded text-sm font-bold shadow hover:opacity-90">
            {t('settleInNow')}
          </button>
        </div>
      </header>

      {/* 2. السلايدر الرئيسي */}
      <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id} 
            onClick={() => navigate('/languages')} 
            className={'absolute inset-0 transition-opacity duration-700 flex flex-col md:flex-row items-center justify-between px-8 md:px-24 cursor-pointer ' + slide.bg + ' ' + (activeSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0')}
          >
            <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
              <h2 className={'text-3xl md:text-5xl font-bold mb-6 ' + slide.text}>{slide.title}</h2>
              <button className="bg-gradient-to-r from-[#b91c1c] to-[#1e3a8a] text-white px-8 py-3 rounded shadow-lg font-bold pointer-events-none">
                {slide.btn}
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
              <img src={slide.img} alt="3D Graphic" className="w-64 md:w-80 object-contain drop-shadow-2xl pointer-events-none" />
            </div>
          </div>
        ))}
        
        <button onClick={(e) => { e.stopPropagation(); setActiveSlide(prev => prev === 0 ? heroSlides.length - 1 : prev - 1); }} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-black/20 hover:bg-black/50 text-white p-2 rounded-full">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <button onClick={(e) => { e.stopPropagation(); setActiveSlide(prev => prev === heroSlides.length - 1 ? 0 : prev + 1); }} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-black/20 hover:bg-black/50 text-white p-2 rounded-full">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {heroSlides.map((_, i) => (
            <div key={i} onClick={(e) => { e.stopPropagation(); setActiveSlide(i); }} className={'h-1.5 cursor-pointer transition-all ' + (activeSlide === i ? 'w-8 bg-red-600' : 'w-3 bg-gray-400')}></div>
          ))}
        </div>
      </section>

      {/* 3. قسم Pilot Cross-border */}
      <section className="py-16 text-center px-4 bg-[#f8f9fa]">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="grid grid-cols-2 gap-0.5"><div className="w-2 h-2 bg-[#b91c1c]"></div><div className="w-2 h-2 bg-[#b91c1c]"></div><div className="w-2 h-2 bg-[#b91c1c]"></div><div className="w-2 h-2 bg-[#b91c1c]"></div></div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827] tracking-tight">{t('pilotTitle')}</h2>
        </div>
        <p className="text-[#6b7280] font-medium text-lg">{t('pilotSubtitle')}</p>
      </section>

      {/* 4. قسم الإحصائيات التفاعلي */}
      <section className="py-16 bg-[#f8f9fa] px-4 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col md:flex-row h-auto md:h-72 gap-2 mt-8">
          {[
            { id: 1, title: t('stat1Title'), desc: t('stat1Desc'), detailText: t('stat1DetailText'), icon: <svg className="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> },
            { id: 2, title: t('stat2Title'), desc: t('stat2Desc'), detailText: t('stat2DetailText'), icon: <svg className="w-8 h-10 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg> },
            { id: 3, title: t('stat3Title'), desc: t('stat3Desc'), detailText: t('stat3DetailText'), icon: <svg className="w-9 h-9 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg> },
            { id: 4, title: t('stat4Title'), desc: t('stat4Desc'), detailText: t('stat4DetailText'), icon: <svg className="w-9 h-9 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg> }
          ].map((stat) => (
            <div 
              key={stat.id} 
              className={"relative bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col justify-end p-6 cursor-pointer overflow-hidden transition-all duration-500 ease-in-out group " + (hoveredStat === stat.id ? "md:flex-[3] flex-[1] bg-red-50 border-red-200" : "md:flex-[1] flex-[1] hover:bg-gray-50")}
              onMouseEnter={() => setHoveredStat(stat.id)}
              onMouseLeave={() => setHoveredStat(null)}
            >
              <div className={"relative z-10 transition-colors duration-300 " + (hoveredStat === stat.id ? "text-red-700" : "text-[#b91c1c]")}>
                {stat.icon}
                <h3 className="text-5xl font-bold leading-none mb-1">{stat.title}</h3>
                <p className="text-gray-800 font-bold">{stat.desc}</p>
                <div className={"overflow-hidden transition-all duration-500 " + (hoveredStat === stat.id ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0")}>
                  <p className="text-sm text-gray-600">{stat.detailText}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. البانر الأزرق */}
      <section className="bg-[#1d8cf8] py-12 relative overflow-hidden flex items-center justify-center">
        <div className="absolute left-10 text-white opacity-20 text-[200px] leading-none font-serif select-none">3</div>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white relative z-10 text-center px-4">{t('bannerTitle')}</h2>
        <div className="absolute right-10 text-white opacity-20 text-[200px] leading-none font-serif select-none">3</div>
      </section>

      {/* 6. الميزات الثلاث */}
      <section className="py-24 px-8 md:px-24 grid grid-cols-1 md:grid-cols-3 gap-12 bg-white relative">
        <div className="relative group cursor-pointer">
          <div className="absolute -top-6 -left-6 text-8xl md:text-9xl font-bold text-gray-100 z-0 transition-all duration-500 group-hover:scale-110 group-hover:text-gray-200">01</div>
          <div className="relative z-10 pt-8">
            <div className="w-5 h-5 bg-red-500 rounded-full mb-6 transition-transform duration-300 group-hover:-translate-y-1"></div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">{t('feature1Title')}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{t('feature1Desc')}</p>
            </div>
        </div>
        <div className="relative group cursor-pointer">
          <div className="absolute -top-6 -left-6 text-8xl md:text-9xl font-bold text-gray-100 z-0 transition-all duration-500 group-hover:scale-110 group-hover:text-gray-200">02</div>
          <div className="relative z-10 pt-8">
            <div className="w-5 h-5 bg-red-500 mb-6 transition-transform duration-300 group-hover:-translate-y-1" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">{t('feature2Title')}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{t('feature2Desc')}</p>
          </div>
        </div>
        <div className="relative group cursor-pointer">
          <div className="absolute -top-6 -left-6 text-8xl md:text-9xl font-bold text-gray-100 z-0 transition-all duration-500 group-hover:scale-110 group-hover:text-gray-200">03</div>
          <div className="relative z-10 pt-8">
            <div className="w-5 h-5 bg-red-500 mb-6 transition-transform duration-300 group-hover:-translate-y-1" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}></div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">{t('feature3Title')}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{t('feature3Desc')}</p>
          </div>
        </div>
      </section>

      {/* 7. قصص التجار */}
      <section className="bg-[#e2e8f0] py-16 px-8 md:px-24">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          <div className="w-full md:w-1/3 flex flex-col justify-between h-full min-h-[250px]">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2 mb-2">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="w-1.5 h-1.5 bg-red-500"></div>
                  <div className="w-1.5 h-1.5 bg-red-500"></div>
                  <div className="w-1.5 h-1.5 bg-red-500"></div>
                  <div className="w-1.5 h-1.5 bg-red-500"></div>
                </div>
                {t('sellerStoryTitle')}
              </h2>
              <p className="text-gray-500">{t('sellerStorySubtitle')}</p>
            </div>
            
            <div className="flex gap-2 mt-6 md:mt-auto pt-4">
              <button onClick={prevStory} className="p-2 bg-white border border-gray-300 rounded text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
              </button>
              <button onClick={nextStory} className="p-2 bg-white border border-gray-300 rounded text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>

          <div className="w-full md:w-2/3 overflow-hidden relative">
            <motion.div 
              className="flex gap-4"
              animate={{ x: -storyIndex * 50 + '%' }} 
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {sellerStories.map((story) => (
                <div key={story.id} className="min-w-[48%] bg-white p-6 rounded-lg shadow-sm relative border border-gray-200 flex flex-col justify-between h-64">
                  <div className="text-red-600 text-5xl font-serif absolute top-4 left-4 opacity-80 leading-none">"</div>
                  <div className="flex justify-center mb-4 mt-2 h-10 items-center">
                     <span className="text-xl font-extrabold text-gray-700 uppercase">{story.logo}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 mb-4 border-b border-gray-100 pb-2">
                    <span>{story.category}</span>
                    <span>{story.year}</span>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed overflow-hidden line-clamp-4">
                    {story.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>

      {/* 8. تذييل الصفحة (CTA) */}
      <footer className="bg-[#1d8cf8] text-white py-16 text-center relative overflow-hidden flex flex-col items-center">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-10 text-9xl font-bold font-serif select-none pointer-events-none">3</div>
        <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-10 text-9xl font-bold font-serif select-none pointer-events-none">3</div>
        <h2 className="text-3xl md:text-4xl font-bold relative z-10 mb-8">{t('bannerTitle')}</h2>
        <button onClick={() => navigate('/languages')} className="bg-white text-gray-800 px-8 py-3 rounded font-bold hover:bg-gray-200 hover:text-black transition-colors relative z-10 mb-12 shadow-md">
          {t('settleInNow')}
        </button>
        <div className="text-sm text-blue-200 relative z-10 w-full text-left px-8 md:px-24">
          {t('copyright')}
        </div>
      </footer>

    </div>
  );
}