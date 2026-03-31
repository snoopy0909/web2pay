export const settings = {
  site_name: 'Dzine2Web',
  theme_color: '#3b82f6',
  hero_title: 'Your Vision, Perfectly Crafted.',
  hero_subtitle: 'We build high-converting, modern, and fast websites tailored for salons, barbershops, restaurants, and local businesses.',
  about_text: "We don't just build websites; we build digital experiences that convert visitors into paying customers.",
  contact_email: 'hello@dzine2web.com',
  contact_phone: '+1 (555) 123-4567',
  contact_address: '123 Web Design St, Digital City, DC 12345'
};

export const packages = [
  {
    id: 1,
    name: 'All Inclusive',
    price: 199,
    description: 'The Launch Package',
    features: JSON.stringify([
      'Custom Modern Design',
      'Responsive Mobile Layout',
      'SEO Optimization',
      'Contact Form Integration',
      '2-3 days Launch Guarantee',
      'Free Domain Setup (you simply purchase your domain name)',
      '1 Month Support (small fee for edits thereafter)'
    ]),
    is_popular: 1
  }
];

export const services = [
  {
    id: 1,
    title: 'Salon Websites',
    slug: 'salon-websites',
    description: 'Beautiful, conversion-focused websites for hair and beauty salons.',
    icon: 'Scissors',
    industry: 'Salons',
    features: JSON.stringify(['Online Booking', 'Service Menu', 'Stylist Profiles', 'Gallery'])
  },
  {
    id: 2,
    title: 'Barbershop Websites',
    slug: 'barbershop-websites',
    description: 'Sleek, modern websites for barbershops.',
    icon: 'Scissors',
    industry: 'Barbershops',
    features: JSON.stringify(['Appointment Scheduling', 'Price List', 'Barber Bios', 'Location Map'])
  },
  {
    id: 3,
    title: 'Restaurant Websites',
    slug: 'restaurant-websites',
    description: 'Mouth-watering websites for restaurants and cafes.',
    icon: 'Utensils',
    industry: 'Restaurants',
    features: JSON.stringify(['Online Menu', 'Table Reservations', 'Online Ordering', 'Gallery'])
  },
  {
    id: 4,
    title: 'Travel Agency Websites',
    slug: 'travel-agency-websites',
    description: 'Inspiring websites for travel agencies and tour operators.',
    icon: 'Plane',
    industry: 'Travel Agencies',
    features: JSON.stringify(['Destination Guides', 'Tour Packages', 'Booking Integration', 'Reviews'])
  }
];
