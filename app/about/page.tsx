import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-zinc-50 py-20 px-6 text-center" data-aos="fade-down">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 md:text-6xl">Our Story</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
          From a small coffee cart to a cherished community space.
        </p>
      </section>

      {/* Content */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="relative mb-16 aspect-video overflow-hidden rounded-3xl bg-zinc-100" data-aos="zoom-in">
             <Image
                src="/images/galeri-8.jpg"
                alt="Nomadix Team and Cafe"
                fill                sizes="(max-width: 1024px) 100vw, 896px"                className="object-cover"
             />
          </div>
          
          <div className="prose prose-lg mx-auto text-zinc-600">
            <h2 className="text-3xl font-bold text-zinc-900 mb-6" data-aos="fade-right">Our Vision & Mission</h2>
            <p className="mb-6" data-aos="fade-up" data-aos-delay="100">
              Founded in 2020, Nomadix began as a passion project for coffee enthusiasts who wanted to create a space that felt like home. Our mission is to provide high-quality, ethically sourced coffee and a welcoming environment for everyone.
            </p>
            
            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12" data-aos="fade-left">The Interior Concept</h2>
            <p className="mb-6" data-aos="fade-up" data-aos-delay="100">
              Our space is designed with a "Modern Minimalist" aesthetic. We use natural wood, soft lighting, and plenty of indoor plants to create a calming and cozy atmosphere. It is this unique ambiance that makes Nomadix the perfect choice for intimate gatherings.
            </p>
            
            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12" data-aos="fade-right">Intimate Wedding Specialization</h2>
            <p className="mb-6" data-aos="fade-up" data-aos-delay="100">
              We realized that many couples were looking for smaller, more personal wedding venues that didn't feel overwhelmed by traditional ballrooms. Nomadix offers a unique alternative—a space that prioritizes connection and intimacy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
