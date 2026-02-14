"use client";

import { useState } from "react";
import Image from "next/image";

const menuData = [
  { id: 1, category: "Coffee", name: "Nomadix Signature Latte", price: "45.000", description: "Our secret blend with creamy milk and honey.", image: "/images/menu-1.jpg" },
  { id: 2, category: "Coffee", name: "Flash Brew", price: "38.000", description: "Iced coffee brewed rapidly for a clean finish.", image: "/images/menu-2.jpg" },
  { id: 3, category: "Non-Coffee", name: "Artisan Matcha", price: "42.000", description: "Premium Uji matcha with steamed milk.", image: "/images/menu-3.jpg" },
  { id: 4, category: "Food", name: "Truffle Fries", price: "48.000", description: "Crispy fries tossed in truffle oil and parmesan.", image: "/images/menu-1.jpg" },
  { id: 5, category: "Food", name: "Classic Avocado Toast", price: "65.000", description: "Sourdough, smashed avocado, and poached eggs.", image: "/images/menu-2.jpg" },
  { id: 6, category: "Snack", name: "Cinnamon Roll", price: "35.000", description: "Warm, gooey, and perfect with coffee.", image: "/images/menu-3.jpg" },
];

const categories = ["All", "Coffee", "Non-Coffee", "Food", "Snack"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMenu = activeCategory === "All" 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-zinc-50 py-20 px-6 text-center border-b border-zinc-100" data-aos="fade-up">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 md:text-6xl">Our Menu</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
          Handcrafted beverages and delicious bites specifically curated for you.
        </p>
      </section>

      {/* Filter */}
      <div className="mx-auto mt-12 mb-12 flex max-w-7xl flex-wrap justify-center gap-4 px-6" data-aos="fade-up" data-aos-delay="200">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
              activeCategory === category 
              ? "bg-amber-600 text-white" 
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu List */}
      <section className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 sm:grid-cols-2">
          {filteredMenu.map((item, index) => (
            <div 
              key={item.id} 
              className="group flex items-center gap-6 border-b border-zinc-100 pb-6 transition-colors hover:border-amber-200"
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              data-aos-delay={(index % 4) * 100}
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-100" data-aos="zoom-in" data-aos-delay={(index % 4) * 100 + 200}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-xl font-bold text-zinc-900 group-hover:text-amber-600 transition-colors">{item.name}</h3>
                  <span className="text-lg font-bold text-zinc-900 shrink-0 ml-4">Rp {item.price}</span>
                </div>
                <p className="text-sm text-zinc-500 line-clamp-2">{item.description}</p>
                <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-widest text-zinc-400">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
