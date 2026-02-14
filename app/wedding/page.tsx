import Image from "next/image";

export default function WeddingPage() {
  const packages = [
    {
      title: "Silver Package",
      capacity: "Up to 20 Pax",
      price: "Rp 15.000.000",
      features: ["Full venue use (4 hours)", "Simple decor & flowers", "Buffet for 20 pax", "Basic sound system"],
    },
    {
      title: "Gold Package",
      capacity: "Up to 50 Pax",
      price: "Rp 35.000.000",
      features: ["Full venue use (6 hours)", "Semi-custom decor", "Buffet for 50 pax", "Pro sound & lighting", "Simple documentation"],
      popular: true,
    },
    {
      title: "Platinum Custom",
      capacity: "Custom Pax",
      price: "Contact Us",
      features: ["Full venue use (Full day)", "Full custom decor", "Premium catering options", "Professional documentation", "Wedding organizer team"],
    },
  ];

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="relative bg-zinc-900 py-32 px-6 text-center text-white overflow-hidden">
        <Image 
          src="/images/wedding-1.jpg"
          alt="Wedding Header"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
          priority
        />
        <div className="relative z-10" data-aos="fade-up">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-500">Intimate Moments</h2>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-7xl">Simple & Intimate Wedding</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-80 md:text-xl">
            Create a celebration as unique as your love story in our aesthetic sanctuary.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl py-24 px-6 md:grid md:grid-cols-2 md:items-center md:gap-16">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-zinc-100" data-aos="fade-right">
          <Image
            src="/images/weding-2.jpg"
            alt="Wedding Venue Setup"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div data-aos="fade-left">
          <h2 className="text-3xl font-bold mb-6">Why Nomadix for your wedding?</h2>
          <p className="text-lg text-zinc-600 mb-6">
            We specialize in intimate weddings where every guest feels like family. Our team handles the details so you can focus on the moment.
          </p>
          <ul className="space-y-4">
            {["Premium Aesthetic Decor", "Professional Catering", "Exclusive Sound & Lighting", "Full Documentation"].map((item, index) => (
              <li key={item} className="flex items-center gap-3 font-medium" data-aos="fade-up" data-aos-delay={index * 100}>
                <svg className="h-5 w-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 10.586l3.293-3.293a1 1 0 111.414 1.414z" /></svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-16 text-3xl font-bold md:text-5xl" data-aos="fade-up">Wedding Packages</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {packages.map((pkg, index) => (
              <div 
                key={pkg.title} 
                className={`relative rounded-3xl bg-white p-8 shadow-sm transition-all hover:shadow-lg ${pkg.popular ? 'ring-2 ring-amber-600 scale-105' : ''}`}
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                {pkg.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-amber-600 px-4 py-1 text-xs font-bold text-white uppercase">Most Popular</span>
                )}
                <h3 className="text-2xl font-bold">{pkg.title}</h3>
                <p className="mt-2 text-zinc-500 font-medium">{pkg.capacity}</p>
                <div className="my-6 h-px bg-zinc-100"></div>
                <div className="mb-8 space-y-4 text-left">
                  {pkg.features.map(f => (
                    <p key={f} className="text-sm text-zinc-600 flex items-center gap-2">
                       <span className="h-1.5 w-1.5 rounded-full bg-amber-600"></span> {f}
                    </p>
                  ))}
                </div>
                <p className="mb-8 text-2xl font-bold text-amber-600">{pkg.price}</p>
                <a
                  href="https://wa.me/6281234567890"
                  className={`block rounded-full py-4 font-bold transition-all ${pkg.popular ? 'bg-amber-600 text-white hover:bg-amber-700' : 'bg-zinc-900 text-white hover:bg-zinc-800'}`}
                >
                  Book This Package
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Placeholder */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16" data-aos="fade-up">Frequently Asked Questions</h2>
        <div className="space-y-8">
          {[
            { q: "Is outdoor seating available?", a: "Yes, we have a beautiful semi-outdoor area perfect for ceremonies." },
            { q: "Can we bring our own catering?", a: "We prioritize our in-house catering to ensure quality, but custom menus are available." }
          ].map((faq, idx) => (
            <div key={faq.q} data-aos="fade-up" data-aos-delay={idx * 100}>
              <h4 className="font-bold text-xl mb-2">{faq.q}</h4>
              <p className="text-zinc-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
