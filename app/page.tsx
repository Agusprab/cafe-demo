import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-zinc-100">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-background.png"
            alt="Nomadix Hero"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative z-10 px-6 text-center" data-aos="fade-up">
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white md:text-7xl">
            Cozy Cafe & <br /> <span className="text-amber-400">Intimate Wedding Venue</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-100 md:text-xl">
            Where every cup tells a story and every moment becomes a cherished memory.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="w-full rounded-full bg-amber-600 px-8 py-4 text-center font-bold text-white transition-all hover:bg-amber-700 sm:w-auto"
            >
              Reserve Table
            </Link>
            <Link
              href="/wedding"
              className="w-full rounded-full bg-white px-8 py-4 text-center font-bold text-zinc-900 transition-all hover:bg-zinc-100 sm:w-auto"
            >
              Wedding Package
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl md:grid md:grid-cols-2 md:items-center md:gap-16">
          <div className="relative mb-12 aspect-4/5 overflow-hidden rounded-3xl bg-zinc-100 md:mb-0" data-aos="fade-right">
             <Image
                src="/images/galeri-1.jpg"
                alt="About Nomadix"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
             />
          </div>
          <div data-aos="fade-left">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-amber-600">Discover Nomadix</h2>
            <h3 className="mb-6 text-3xl font-bold md:text-5xl">Crafting Experiences, One Sip at a Time.</h3>
            <p className="mb-8 text-lg leading-relaxed text-zinc-600">
              Nomadix isn't just a cafe; it's a sanctuary for the soul. Founded on the belief that great coffee and beautiful spaces should be shared, we've created a cozy haven that seamlessly transforms into an intimate wedding venue.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-zinc-600">
              Whether you're looking for a quiet corner to work or the perfect backdrop for your "I do," our space is designed to be cozy, intimate, and private event friendly.
            </p>
            <Link href="/about" className="font-bold text-zinc-900 underline decoration-amber-600 decoration-2 underline-offset-4 hover:text-amber-600 transition-colors">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Our Menu Highlight */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-600">Taste the Excellence</h2>
          <h3 className="mb-16 text-3xl font-bold md:text-5xl">Our Signature Selection</h3>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-md" data-aos="fade-up" data-aos-delay={item * 100}>
                <div className="relative aspect-square bg-zinc-100 transition-transform group-hover:scale-105">
                  <Image
                    src={`/images/menu-${item}.jpg`}
                    alt={`Menu Item ${item}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-left">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xl font-bold">Menu Item Name</h4>
                    <span className="text-amber-600 font-bold">Rp 45k</span>
                  </div>
                  <p className="text-sm text-zinc-500">Delicious description of this menu item, made with love and fresh ingredients.</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16">
            <Link href="/menu" className="rounded-full border-2 border-zinc-900 px-8 py-3 font-bold transition-all hover:bg-zinc-900 hover:text-white">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Wedding Package Highlight */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-600">Say I Do</h2>
            <h3 className="text-3xl font-bold md:text-5xl">Intimate Wedding Packages</h3>
          </div>

          <div className="grid gap-12 md:grid-cols-2 md:items-center">
             <div>
                <div className="mb-8 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">Elegant Decoration</h4>
                    <p className="text-zinc-500">Aethestic and minimal decor that complements our natural cafe vibe.</p>
                  </div>
                </div>
                <div className="mb-8 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">Curated Catering</h4>
                    <p className="text-zinc-500">Exquisite food and beverage options from our cafe experts.</p>
                  </div>
                </div>
                <div className="mb-8">
                  <p className="text-2xl font-bold">Packages start from <span className="text-amber-600">Rp 15.000.000</span></p>
                  <p className="text-zinc-500 mt-2">Perfect for 20 - 50 guests</p>
                </div>
                <Link href="/wedding" className="inline-block rounded-full bg-zinc-900 px-8 py-4 font-bold text-white transition-all hover:bg-zinc-800">
                  Explore Wedding Packages
                </Link>
             </div>
             <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-zinc-100">
                <Image
                  src="/images/wedding-1.jpg"
                  alt="Wedding Setup"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-zinc-900 py-24 px-6 text-white text-center">
        <h2 className="mb-16 text-3xl font-bold md:text-5xl">Capturing Memories</h2>
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            { id: 2, ext: 'jpg' },
            { id: 3, ext: 'jpg' },
            { id: 4, ext: 'jpeg' },
            { id: 5, ext: 'jpeg' }
          ].map((img, idx) => (
            <div key={img.id} className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-800 transition-transform hover:scale-[1.02]" data-aos="zoom-in" data-aos-delay={idx * 50}>
              <Image
                src={`/images/galeri-${img.id}.${img.ext}`}
                alt={`Gallery photo ${img.id}`}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/gallery" className="text-amber-500 font-bold hover:underline">View All Gallery</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-16 text-3xl font-bold md:text-5xl">What Our Guests Say</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl bg-zinc-50 p-8 text-left" data-aos="fade-right">
              <div className="mb-4 flex text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                ))}
              </div>
              <p className="mb-6 italic text-zinc-600">"The coffee here is exceptional, but the atmosphere is what truly sets it apart. It was the perfect place for our small intimate ceremony."</p>
              <h4 className="font-bold">— Sarah & John</h4>
            </div>
            <div className="rounded-3xl bg-zinc-50 p-8 text-left" data-aos="fade-left">
              <div className="mb-4 flex text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                ))}
              </div>
              <p className="mb-6 italic text-zinc-600">"Best latte in town! We also love coming here for brunch on weekends. The staff is so friendly and welcoming."</p>
              <h4 className="font-bold">— Michael T.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-600 py-24 px-6 text-white text-center">
        <h2 className="mb-6 text-3xl font-bold md:text-5xl">Book Your Event Now</h2>
        <p className="mx-auto mb-10 max-w-2xl text-lg opacity-90">
          Ready to create unforgettable memories? Contact us today to reserve a table or discuss your wedding plans.
        </p>
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-10 py-5 font-bold text-amber-600 transition-all hover:bg-zinc-100"
        >
          <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.61 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Chat via WhatsApp
        </a>
      </section>
    </div>
  );
}
