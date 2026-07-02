const serviceData = {
  network: {
    icon: '🔌',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
  },
  security: {
    icon: '🛡',
    image: 'https://images.unsplash.com/photo-1557597774-9d2732df76f7?w=800&q=80',
  },
  it: {
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1534665482403-a909d0d97c67?w=800&q=80',
  },
  express: {
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1581092921461-39b21c1d1f5a?w=800&q=80',
  },
  quote: {
    icon: '📋',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
  },
};

export default function ServiceCard({ serviceKey, name, description, ctaText }) {
  const data = serviceData[serviceKey];

  return (
    <div className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 min-h-[380px] sm:min-h-[420px] lg:min-h-[480px] xl:min-h-[440px]">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${data.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/50 to-transparent" />

      <div className="relative z-10 h-full min-h-[380px] sm:min-h-[420px] lg:min-h-[480px] xl:min-h-[440px] flex flex-col justify-end p-6 md:p-8 lg:p-10">
        <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-5 border border-white/20 group-hover:bg-brand-gold/20 group-hover:border-brand-gold/30 transition-all duration-300">
          <span className="text-2xl">{data.icon}</span>
        </div>
        <h3 className="text-xl lg:text-2xl font-bold text-white mb-3">{name}</h3>
        <p className="text-sm lg:text-base text-gray-300 mb-6 lg:mb-8 leading-relaxed">{description}</p>
        <a
          href="/contact"
          className="inline-block self-start px-6 lg:px-8 py-3 lg:py-4 bg-brand-gold text-brand-navy font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 text-sm uppercase tracking-wider shadow-lg shadow-brand-gold/20"
        >
          {ctaText}
        </a>
      </div>
    </div>
  );
}
