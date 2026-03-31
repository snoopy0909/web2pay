import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Smartphone, Search, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import SEO from '../components/SEO';
import { packages, settings } from '../data';

const faqs = [
  {
    q: "How long does it take to build my website?",
    a: "Most websites are completed within 3–7 business days once we receive all the necessary information such as photos, services, and business details."
  },
  {
    q: "Do I have to pay monthly fees?",
    a: "No. Your website will continue to run normally after it is built and there is no required monthly fee."
  },
  {
    q: "Can I update the website myself?",
    a: "The website is professionally managed to keep it secure, fast, and running smoothly. Because of this, updates are handled by our team.\n\nIf you ever need changes — like adding a new barber, updating photos, or editing services — simply send us the information and we’ll take care of it for a small fee from ($10-$15)."
  },
  {
    q: "Do I own my website?",
    a: "Yes. Once your website is completed and paid for, it belongs to your business. You have full rights to the website and its content."
  },
  {
    q: "Can customers book appointments online?",
    a: "Yes. Your website can include links to your booking system or scheduling platform so customers can easily book appointments online."
  },
  {
    q: "Can my website be viewed on phones?",
    a: "Yes. Your website is fully mobile-friendly, meaning it will look great and function smoothly on phones, tablets, and desktop computers."
  },
  {
    q: "Can I add more features later?",
    a: "Absolutely. As your business grows, your website can grow right alongside it. Whether you need to add brand new web pages, completely refresh the website's look and feel, integrate new booking widgets, build out interactive photo galleries, or launch seasonal promotions, we've got you covered. We keep all of these extensive upgrades highly affordable, typically requiring just a small setup fee of $20–$30."
  }
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <SEO 
        title="Dzine2Web | Premium Website Design Services"
        description="We build high-converting, modern, and minimal websites for local businesses. Get a professional online presence that drives growth."
        schema={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Dzine2Web",
          "url": "https://dzine2web.com",
          "description": "Premium Website Design Services for Local Businesses"
        }}
      />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-8 border border-emerald-500/20">
            <Zap className="w-4 h-4" /> No Monthly Fees. 100% Ownership.
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1] whitespace-pre-line">
            Your Vision, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Perfectly Crafted.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            {settings.hero_subtitle || "We build high-converting, modern, and fast websites tailored for salons, barbershops, restaurants, and local businesses."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="https://pay.jim.com/dzine2web/Ri0x-1sFFuV4YGn-199.00" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-100 text-black rounded-full font-bold text-lg transition-all flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              Claim Your Website <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a href="https://elitebeautysalon.vercel.app/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:bg-white/10 text-white rounded-full font-semibold text-lg transition-all flex items-center justify-center">
              View Demo Again
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center items-center gap-6 sm:gap-10 text-sm font-medium text-zinc-400">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="tracking-wider">FAST</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="tracking-wider">SECURE</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-blue-400" />
              <span className="tracking-wider">MODERN</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Everything You Need to <span className="text-blue-400">Succeed</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {settings.about_text || "We don't just build websites; we build digital experiences that convert visitors into paying customers."}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Zap className="w-8 h-8 text-yellow-400" />, title: 'Lightning Fast', desc: 'Optimized for speed to keep your visitors engaged.' },
              { icon: <Smartphone className="w-8 h-8 text-blue-400" />, title: 'Mobile First', desc: 'Looks perfect on every device, guaranteed.' },
              { icon: <Search className="w-8 h-8 text-green-400" />, title: 'SEO Ready', desc: 'Built with best practices to rank higher on Google.' },
              { icon: <ShieldCheck className="w-8 h-8 text-purple-400" />, title: 'Secure & Reliable', desc: 'Enterprise-grade security for your peace of mind.' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-8 hover:bg-white/5 transition-colors">
                <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-white font-semibold text-xl mb-3">{feature.title}</h4>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simple, <span className="text-emerald-400">Transparent</span> Pricing</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Choose the perfect package for your business needs.</p>
          </div>

          <div className="flex justify-center">
            {packages.map((pkg) => {
              const features = JSON.parse(pkg.features || '[]');
              return (
                <div key={pkg.id} className="w-full max-w-md bg-zinc-900/50 border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-colors">
                  <h3 className="text-2xl font-bold text-white mb-2">{pkg.description || 'The Launch Package'}</h3>
                  <div className="mb-8 flex items-baseline">
                    <span className="text-5xl font-bold text-white">${pkg.price}</span>
                    <span className="text-emerald-400 font-semibold ml-3 bg-emerald-500/10 px-3 py-1 rounded-full text-sm uppercase tracking-wider border border-emerald-500/20">One-Time Payment</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start text-gray-200 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="https://pay.jim.com/dzine2web/Ri0x-1sFFuV4YGn-199.00"
                    target="_blank" rel="noopener noreferrer"
                    className="w-full flex items-center justify-center py-4 rounded-xl font-bold text-lg transition-all bg-white text-black hover:bg-gray-200 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                  >
                    Buy Now
                  </a>
                  <div className="mt-4 flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    Secure payment processing. No hidden fees.
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-zinc-950/50 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-white/10 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-medium text-white">{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6">
                    <p className="text-zinc-400 mt-2 leading-relaxed whitespace-pre-line">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
