import { Link } from 'react-router-dom';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { packages } from '../data';

export default function Pricing() {
  return (
    <div className="pt-32 pb-32">
      <SEO 
        title="Pricing | Dzine2Web"
        description="Simple, transparent pricing for premium website design packages. Choose the perfect plan for your business."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Simple, <span className="text-emerald-400">Transparent</span> Pricing</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the perfect package for your business needs. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-32">
          {packages.map((pkg) => {
            const features = JSON.parse(pkg.features || '[]');
            return (
              <div key={pkg.id} className={`relative glass-panel rounded-3xl p-8 border ${pkg.is_popular ? 'border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.15)]' : 'border-white/10'}`}>
                {pkg.is_popular === 1 && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-gray-400 mb-6 h-12">{pkg.description}</p>
                <div className="mb-8 flex items-baseline">
                  <span className="text-4xl font-display font-bold text-white">${pkg.price}</span>
                  <span className="text-emerald-400 font-semibold ml-3 bg-emerald-500/10 px-3 py-1 rounded-full text-sm uppercase tracking-wider border border-emerald-500/20">One-Time Payment</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center text-gray-200 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a 
                  href="https://pay.jim.com/dzine2web/Ri0x-1sFFuV4YGn-199.00"
                  target="_blank" rel="noopener noreferrer"
                  className={`w-full block text-center py-4 rounded-xl font-bold text-lg transition-all ${pkg.is_popular ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]' : 'bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]'}`}
                >
                  Buy Now
                </a>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Everything you need to know about our pricing and services.</p>
          </div>

          <div className="space-y-6">
            {[
              { q: 'Are there any hidden fees?', a: 'No, our pricing is completely transparent. You pay the one-time fee listed for the package. Domain and hosting costs are separate and paid directly to the provider.' },
              { q: 'How long does it take to build a website?', a: 'Typically, a Basic package takes 1-2 weeks, Professional takes 2-4 weeks, and Premium takes 4-8 weeks depending on complexity and how quickly you provide content.' },
              { q: 'Do you offer revisions?', a: 'Yes! We offer 2 rounds of revisions for Basic, 3 for Professional, and unlimited revisions during the design phase for Premium packages.' },
              { q: 'What happens after I pay?', a: 'Once payment is confirmed, you will receive a welcome email with a questionnaire to gather information about your business, branding, and goals. Then we start designing!' }
            ].map((faq, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/10">
                <div className="flex items-start">
                  <HelpCircle className="w-6 h-6 text-blue-500 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">{faq.q}</h4>
                    <p className="text-gray-400 leading-relaxed">{faq.a}</p>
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
