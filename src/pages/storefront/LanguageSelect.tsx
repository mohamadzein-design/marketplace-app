import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function LanguageSelect() {
  const {  t, i18n } = useTranslation();
  const navigate = useNavigate();

  const countries = [
    { code: 'at', name: 'Austria', lang: 'de' },
    { code: 'fr', name: 'France', lang: 'en' },
    { code: 'de', name: 'Germany', lang: 'de' },
    { code: 'it', name: 'Italy', lang: 'en' },
    { code: 'es', name: 'Spain', lang: 'es' },
    { code: 'ch', name: 'Switzerland', lang: 'de' },
    { code: 'gb', name: 'United Kingdom', lang: 'en' },
    { code: 'jp', name: 'Japan', lang: 'en' },
    { code: 'cn', name: 'China', lang: 'zh' },
    { code: 'us', name: 'USA', lang: 'en' },
    { code: 'ca', name: 'Canada', lang: 'en' },
    { code: 'mx', name: 'Mexico', lang: 'es' },
    { code: 'br', name: 'Brazil', lang: 'pt' },
    { code: 'co', name: 'Colombia', lang: 'es' },
    { code: 'cl', name: 'Chile', lang: 'es' },
    { code: 'pe', name: 'Peru', lang: 'es' },
    { code: 've', name: 'Venezuela', lang: 'es' },
    { code: 'hn', name: 'Honduras', lang: 'es' },
    { code: 'tr', name: 'Turkey', lang: 'tr' }
  ];

  const handleLanguageSelect = (langCode: string) => {
    i18n.changeLanguage(langCode);
    navigate('/store');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col items-center pt-8 pb-16 px-4">
      
      {/* الهيدر المبسط */}
      <div className="w-full max-w-6xl flex justify-center mb-12 border-b border-gray-300 pb-4">
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
      </div>

      {/* العنوان */}
      <h1 className="text-3xl md:text-4xl font-serif mb-12 text-center text-gray-900">
        {t('PICKPICK is available in the following countries:')}
      </h1>

      {/* الأعلام */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-10 w-full max-w-6xl justify-items-center mb-16">
        {countries.map((country) => (
          <div 
            key={country.code} 
            onClick={() => handleLanguageSelect(country.lang)}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden mb-2 border border-gray-300 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
               <img 
                 src={`https://flagcdn.com/w160/${country.code}.png`} 
                 alt={country.name} 
                 className="w-full h-full object-cover"
               />
            </div>
            <span className="font-serif text-sm text-gray-700">
              {country.name}
            </span>
          </div>
        ))}
      </div>

     {/* الكتالوج (الـ 6 أعمدة) - صور 3D */}
<div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 border-t border-gray-300 pt-16">
  
  {/* 1. Efficient logistics */}
  <div className="flex flex-col items-start">
      <div className="w-full h-48 mb-6 flex justify-center items-center">
          <img src="https://img.freepik.com/free-vector/delivery-service-concept-illustration_114360-1283.jpg?w=740" alt="Logistics 3D" className="h-full object-contain mix-blend-multiply" />
      </div>
      <h3 className="text-xl font-serif text-[#a11c25] mb-3">Efficient logistics</h3>
      <p className="text-sm text-gray-600 leading-relaxed">Lay an efficient logistics network to solve cross-border logistics problems.<br/><br/>PICKPICK Logistics Service SLS & Localized Fulfillment.</p>
  </div>

  {/* 2. Safe and fast payment */}
  <div className="flex flex-col items-start">
      <div className="w-full h-48 mb-6 flex justify-center items-center">
          <img src="https://img.freepik.com/free-vector/safe-payments-concept-illustration_114360-1520.jpg?w=740" alt="Payment 3D" className="h-full object-contain mix-blend-multiply" />
      </div>
      <h3 className="text-xl font-serif text-[#a11c25] mb-3">Safe and fast payment</h3>
      <p className="text-sm text-gray-600 leading-relaxed">Sellers can withdraw funds through PICKPICK official wallet, or third-party payment service providers LianLian, Payoneer, PingPong.<br/><br/>The transaction is safe and fast, and the platform payment cycle is once a week.</p>
  </div>

  {/* 3. Powerful management platform */}
  <div className="flex flex-col items-start">
      <div className="w-full h-48 mb-6 flex justify-center items-center">
          <img src="https://img.freepik.com/free-vector/dashboard-concept-illustration_114360-1130.jpg?w=740" alt="Management 3D" className="h-full object-contain mix-blend-multiply" />
      </div>
      <h3 className="text-xl font-serif text-[#a11c25] mb-3">Powerful management platform</h3>
      <p className="text-sm text-gray-600 leading-relaxed">The backend provides functions such as batch new products, order tracking, sales reports, etc.<br/><br/>One-stop shop to meet store management needs.</p>
  </div>

  {/* 4. Local customer service */}
  <div className="flex flex-col items-start">
      <div className="w-full h-48 mb-6 flex justify-center items-center">
          <img src="https://img.freepik.com/free-vector/customer-support-concept-illustration_114360-1060.jpg?w=740" alt="Customer Service 3D" className="h-full object-contain mix-blend-multiply" />
      </div>
      <h3 className="text-xl font-serif text-[#a11c25] mb-3">Local customer service</h3>
      <p className="text-sm text-gray-600 leading-relaxed">The customer service team is highly localized, covering areas with small languages.<br/><br/>Currently providing free customer service to solve language problems.</p>
  </div>

  {/* 5. Recommended products */}
  <div className="flex flex-col items-start">
      <div className="w-full h-48 mb-6 flex justify-center items-center">
          <img src="https://img.freepik.com/free-vector/recommendation-concept-illustration_114360-1084.jpg?w=740" alt="Recommended 3D" className="h-full object-contain mix-blend-multiply" />
      </div>
      <h3 className="text-xl font-serif text-[#a11c25] mb-3">Recommended products</h3>
      <p className="text-sm text-gray-600 leading-relaxed">Provide product selection suggestions and operation information every week.<br/><br/>Help you gain a deeper understanding of the market, accurately select products, and easily create hot items.</p>
  </div>

  {/* 6. API Integration */}
  <div className="flex flex-col items-start">
      <div className="w-full h-48 mb-6 flex justify-center items-center">
          <img src="https://img.freepik.com/free-vector/api-concept-illustration_114360-1297.jpg?w=740" alt="API 3D" className="h-full object-contain mix-blend-multiply" />
          </div>
      <h3 className="text-xl font-serif text-[#a11c25] mb-3">API Integration</h3>
      <p className="text-sm text-gray-600 leading-relaxed">Connect with domestic mainstream ERP to efficiently manage products and orders.<br/><br/>Flexibly customize the backend system that best suits you.</p>
  </div>

</div>

    </div>
  );
}