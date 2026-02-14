"use client";

import { useState } from "react";
import Image from "next/image";

const categories = ["All", "Cafe Interior", "Food & Drinks", "Wedding Event"];

const galleryImages = [
  { id: 1, ext: 'jpg' },
  { id: 2, ext: 'jpg' },
  { id: 3, ext: 'jpg' },
  { id: 4, ext: 'jpeg' },
  { id: 5, ext: 'jpeg' },
  { id: 6, ext: 'jpg' },
  { id: 7, ext: 'jpg' },
  { id: 8, ext: 'jpg' },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-zinc-50 py-20 px-6 text-center" data-aos="fade-up">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 md:text-6xl">Our Gallery</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600" data-aos="fade-up" data-aos-delay="100">
          A visual journey through Nomadix cafe and memorable events.
        </p>
      </section>

      {/* Tabs */}
      <div className="mx-auto mt-12 mb-12 flex max-w-7xl flex-wrap justify-center gap-4 px-6" data-aos="fade-up" data-aos-delay="200">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`text-sm font-bold transition-all border-b-2 px-2 py-1 ${
              activeTab === cat 
              ? "border-amber-600 text-amber-600" 
              : "border-transparent text-zinc-400 hover:text-zinc-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          {galleryImages.map((img, index) => (
            <div 
              key={img.id} 
              className="relative aspect-4/5 rounded-2xl bg-zinc-100 overflow-hidden group"
              data-aos={index % 2 === 0 ? "fade-up" : "fade-down"}
              data-aos-delay={(index % 4) * 100}
            >
               <Image
                  src={`/images/galeri-${img.id}.${img.ext}`}
                  alt={`Gallery Image ${img.id}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="text-white text-xs font-bold uppercase tracking-widest">View Concept</span>
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
