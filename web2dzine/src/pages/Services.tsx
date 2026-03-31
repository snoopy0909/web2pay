import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { services } from '../data';

export default function Services() {
  return (
    <div className="pt-24 pb-32">
      <SEO 
        title="Our Services | Dzine2Web"
        description="Explore our tailored website design services for salons, barbershops, restaurants, and travel agencies."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We specialize in creating industry-specific websites that are designed to convert visitors into loyal customers.
          </p>
        </div>

        <div className="space-y-32">
          {services.map((service, index) => {
            const features = JSON.parse(service.features || '[]');
            const isEven = index % 2 === 0;

            return (
              <div key={service.id} id={service.slug} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                    <img 
                      src={`https://picsum.photos/seed/${service.slug}/800/600`} 
                      alt={service.title} 
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-8 left-8 z-20">
                      <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide mb-4 inline-block">
                        {service.industry}
                      </span>
                      <h2 className="text-3xl font-display font-bold text-white">{service.title}</h2>
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-1/2">
                  <h3 className="text-2xl font-bold text-white mb-4">Tailored for your business</h3>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center text-gray-300">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <a 
                    href="https://pay.jim.com/dzine2web/Ri0x-1sFFuV4YGn-199.00"
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-all border border-white/10"
                  >
                    Claim Your Website <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
