import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="relative py-20 px-6 text-center text-white overflow-hidden">
        <Image
          src="/images/galeri-8.jpg"
          alt="Contact Nomadix"
          fill
          sizes="100vw"
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10" data-aos="fade-up">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">Get in Touch</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90">
            Have a question or want to book a venue? We're here to help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-24 px-6 md:grid md:grid-cols-2 md:gap-16">
        {/* Contact info & Form */}
        <div data-aos="fade-right">
           <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6 text-zinc-600">
                <div className="flex items-start gap-4" data-aos="fade-up" data-aos-delay="100">
                   <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                   </div>
                   <div>
                      <h4 className="font-bold text-zinc-900">Address</h4>
                      <p>Jl. Aesthetic No. 123, Jakarta Selatan</p>
                   </div>
                </div>
                <div className="flex items-start gap-4" data-aos="fade-up" data-aos-delay="200">
                   <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                   <div>
                      <h4 className="font-bold text-zinc-900">Operational Hours</h4>
                      <p>Mon - Fri: 09:00 - 21:00</p>
                      <p>Sat - Sun: 08:00 - 22:00</p>
                   </div>
                </div>
                <div className="flex items-start gap-4" data-aos="fade-up" data-aos-delay="300">
                   <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                   </div>
                   <div>
                      <h4 className="font-bold text-zinc-900">Phone</h4>
                      <p>+62 812-3456-7890</p>
                   </div>
                </div>
              </div>
           </div>

           <form className="space-y-4 rounded-3xl bg-zinc-50 p-8 shadow-sm" data-aos="fade-up" data-aos-delay="200">
              <h3 className="text-2xl font-bold mb-4">Reservasi & Tanya</h3>
              <div>
                 <label className="block text-sm font-bold text-zinc-700 mb-2">Nama Lengkap</label>
                 <input type="text" className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 focus:border-amber-600 focus:outline-none" placeholder="Masukkan nama anda" />
              </div>
              <div>
                 <label className="block text-sm font-bold text-zinc-700 mb-2">Email / No WhatsApp</label>
                 <input type="text" className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 focus:border-amber-600 focus:outline-none" placeholder="Masukkan kontak telp/email" />
              </div>
              <div>
                 <label className="block text-sm font-bold text-zinc-700 mb-2">Pesan</label>
                 <textarea className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 focus:border-amber-600 focus:outline-none" rows={4} placeholder="Ceritakan kebutuhan anda"></textarea>
              </div>
              <button type="button" className="w-full rounded-xl bg-amber-600 py-4 font-bold text-white transition-all hover:bg-amber-700">Kirim Pesan</button>
           </form>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 md:mt-0" data-aos="zoom-in" data-aos-delay="400">
          <div className="h-full min-h-[400px] w-full rounded-3xl bg-zinc-100 overflow-hidden relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.148856224258!2d106.89664777579817!3d-6.110651893875892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1f389a307fb7%3A0xa936974f9b9ace76!2sNomadix%20Cafe!5e0!3m2!1sid!2sid!4v1771084019516!5m2!1sid!2sid" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
