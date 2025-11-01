
import React from 'react';
import { FeatureCard } from './components/FeatureCard';
import { HomeIcon, ClockIcon, TrendingUpIcon, UsersIcon } from './components/Icons';

// TypeScript declaration for the TikTok Pixel function on the window object
declare global {
  interface Window {
    ttq: any;
  }
}

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/IKueOe4p2TlCnRExoSxxsr";

const App: React.FC = () => {

  // Function to handle the click and track the event
  const handleJoinClick = () => {
    if (window.ttq) {
      // Using 'SubmitForm' as a standard event for completing the main action
      window.ttq.track('SubmitForm');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-teal-900 to-gray-900 text-white font-[Cairo,sans-serif]">
      <main className="container mx-auto px-4 py-8 sm:py-16">
        <div className="max-w-4xl mx-auto text-center">

          <div className="mb-8">
            <span className="inline-block bg-emerald-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
              حصرياً للسيدات
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight">
            حققي استقلالكِ المادي من راحة منزلك
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            فرصة حقيقية للانضمام إلى فريق عمل نسائي ناجح. ابدئي رحلتك نحو تحقيق أهدافك المالية والشخصية بمرونة تامة.
          </p>

          <div className="mb-12">
            <a
              href={WHATSAPP_GROUP_LINK}
              onClick={handleJoinClick}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-2xl py-4 px-12 rounded-full transition-transform duration-300 transform hover:scale-105 shadow-lg animate-pulse"
              aria-label="الانضمام إلى مجموعة الواتساب"
            >
              انضمي الآن إلى المجموعة
            </a>
            <p className="mt-4 text-gray-400">
              اضغطي على الزر للانضمام الفوري عبر واتساب
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<HomeIcon />}
              title="عمل من المنزل"
              description="أديري عملكِ بالكامل من أي مكان يناسبكِ."
            />
            <FeatureCard
              icon={<ClockIcon />}
              title="أوقات عمل مرنة"
              description="نظام عمل يتناسب مع مسؤولياتكِ والتزاماتكِ الأخرى."
            />
            <FeatureCard
              icon={<TrendingUpIcon />}
              title="أرباح متنامية"
              description="فرص حقيقية لزيادة دخلكِ وتحقيق أرباح مجزية."
            />
            <FeatureCard
              icon={<UsersIcon />}
              title="دعم وتدريب"
              description="نقدم لكِ تدريبًا شاملاً ودعمًا مستمرًا لضمان نجاحك."
            />
          </div>
        </div>
      </main>

      <footer className="text-center py-6">
        <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()}. كل الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};

export default App;
