import { Link } from 'react-router-dom';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/FadeUp';

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-stone-100">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/9818820/pexels-photo-9818820.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="About ReThread"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <FadeUp>
            <p className="text-xs font-medium tracking-widest uppercase text-white/60 mb-4">Our Story</p>
            <h1 className="font-serif text-5xl sm:text-6xl text-white leading-tight max-w-2xl">
              Fashion That Thinks About Tomorrow
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Who We Are</p>
            <h2 className="font-serif text-4xl text-stone-900 mb-6 leading-tight">
              We believe great style doesn't require brand new.
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed mb-4">
              ReThread was born from a simple idea: the best clothes are the ones that already exist. We curate, authenticate, and give second chances to premium fashion pieces that deserve to be loved again.
            </p>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              Our team of stylists and authentication specialists carefully select each item, ensuring every piece meets our quality standards before it reaches you. We believe sustainable fashion should be beautiful, accessible, and guilt-free.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
            >
              Shop the Collection
            </Link>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/6070068/pexels-photo-6070068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400"
                alt="Fashion curation"
                className="w-full aspect-[3/4] object-cover"
              />
              <img
                src="https://images.pexels.com/photos/34590186/pexels-photo-34590186.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400"
                alt="Thrift shopping"
                className="w-full aspect-[3/4] object-cover mt-8"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Values */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">What Drives Us</p>
            <h2 className="font-serif text-4xl text-stone-900">Our Values</h2>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '♻',
                title: 'Sustainability First',
                desc: 'Every purchase extends a garment\'s life and reduces textile waste. The fashion industry is the second largest polluter — we\'re changing that, one piece at a time.',
              },
              {
                icon: '✓',
                title: 'Rigorous Authentication',
                desc: 'Every item is inspected by our in-house team. We check for authenticity, quality, and accurately describe condition. No surprises when it arrives.',
              },
              {
                icon: '◇',
                title: 'Curation Over Quantity',
                desc: 'We\'d rather show you 50 exceptional pieces than 5,000 mediocre ones. Our stylists handpick items that reflect real editorial taste.',
              },
            ].map(val => (
              <StaggerItem key={val.title}>
                <div className="text-center px-6">
                  <span className="text-4xl block mb-5">{val.icon}</span>
                  <h3 className="font-serif text-xl text-stone-900 mb-3">{val.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{val.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Numbers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeUp className="text-center mb-14">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">Our Impact</p>
          <h2 className="font-serif text-4xl text-stone-900">By The Numbers</h2>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '12,000+', label: 'Items Rehomed', sub: 'and counting' },
            { value: '3.6T', label: 'kg CO₂ Saved', sub: 'vs. buying new' },
            { value: '98%', label: 'Customer Satisfaction', sub: 'verified reviews' },
            { value: '2019', label: 'Founded', sub: 'in London, UK' },
          ].map(stat => (
            <StaggerItem key={stat.label}>
              <p className="font-serif text-4xl text-stone-900 mb-1">{stat.value}</p>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-600 mb-1">{stat.label}</p>
              <p className="text-xs text-stone-400">{stat.sub}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Sustainability */}
      <section className="relative overflow-hidden py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="aspect-[4/3] lg:aspect-auto">
            <img
              src="https://images.pexels.com/photos/30922974/pexels-photo-30922974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900"
              alt="Sustainable fashion"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-stone-900 text-white flex items-center px-8 lg:px-16 py-16">
            <FadeUp>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Our Commitment</p>
              <h2 className="font-serif text-4xl mb-6 leading-tight">
                The Most Sustainable Garment Is One That Already Exists
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed mb-4">
                Fast fashion produces 92 million tonnes of textile waste per year. By choosing pre-loved, you're directly reducing that number. Every piece in our collection is a vote for a more thoughtful fashion industry.
              </p>
              <p className="text-stone-300 text-sm leading-relaxed mb-8">
                We offset our shipping emissions, use recycled packaging, and partner with local charities to ensure that items that don't sell go to people who need them — never to landfill.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center border border-white/30 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-stone-900 transition-all"
              >
                Get In Touch
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeUp className="text-center mb-14">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">The People Behind It</p>
          <h2 className="font-serif text-4xl text-stone-900">Our Team</h2>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Clara M.', role: 'Founder & Creative Director', img: 'https://images.pexels.com/photos/7760568/pexels-photo-7760568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=300' },
            { name: 'James T.', role: 'Head of Authentication', img: 'https://images.pexels.com/photos/16238583/pexels-photo-16238583.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=300' },
            { name: 'Sofia K.', role: 'Lead Stylist & Buyer', img: 'https://images.pexels.com/photos/27028696/pexels-photo-27028696.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=300' },
            { name: 'David L.', role: 'Operations Director', img: 'https://images.pexels.com/photos/29132581/pexels-photo-29132581.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=300' },
          ].map((member) => (
            <StaggerItem key={member.name}>
              <div>
                <div className="aspect-[3/4] bg-stone-100 overflow-hidden mb-3">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <p className="font-medium text-stone-900 text-sm">{member.name}</p>
                <p className="text-xs text-stone-400 tracking-wide mt-0.5">{member.role}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* CTA */}
      <FadeUp>
        <section className="bg-stone-900 text-white py-20 text-center">
          <div className="max-w-2xl mx-auto px-4">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Join The Movement</p>
            <h2 className="font-serif text-4xl mb-4">Ready to Shop Differently?</h2>
            <p className="text-stone-400 text-sm mb-8">Discover hundreds of curated pre-loved pieces waiting for a new home.</p>
            <Link
              to="/shop"
              className="inline-flex items-center bg-white text-stone-900 text-xs font-medium tracking-widest uppercase px-10 py-4 hover:bg-stone-100 transition-colors"
            >
              Explore the Collection
            </Link>
          </div>
        </section>
      </FadeUp>
    </PageTransition>
  );
};
