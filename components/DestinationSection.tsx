"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=2070&auto=format&fit=crop",
    alt: "Aerial view of a coastal village with turquoise water",
  },
  {
    src: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop",
    alt: "Serene beach cove bordered by lush green cliffs",
  },
  {
    src: "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?q=80&w=2070&auto=format&fit=crop",
    alt: "Traditional lakeside house surrounded by mountain scenery",
  },
];

export function DestinationSection() {
  return (
    <section
      className="max-w-7xl mx-auto w-full px-6 lg:px-10 py-20 md:py-28"
      aria-labelledby="destination-heading"
    >
      <div className="grid grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Main Feature Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6 h-[280px] md:h-[320px] relative rounded-[2rem] overflow-hidden shadow-md group cursor-pointer"
        >
          <Image
            src="https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop"
            alt="Breathtaking cliffside houses overlooking a Mediterranean bay"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

        {/* Text Block */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6 pl-0 md:pl-10 space-y-5"
        >
          <h2
            id="destination-heading"
            className="text-3xl md:text-4xl font-bold leading-tight text-foreground max-w-sm"
          >
            Helouse Calaboiue Mouninshizes
          </h2>
          <p className="text-muted leading-relaxed font-medium text-sm md:text-base max-w-md">
            There must be a balance between the body, mind and spirit. To align
            this correctly, proper care and attention are required to find our
            inner peace and connect with our natural surroundings.
          </p>
        </motion.div>

        {/* Gallery Images */}
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="col-span-12 sm:col-span-6 md:col-span-4 h-[200px] md:h-[220px] relative rounded-[2rem] overflow-hidden shadow-md group cursor-pointer"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
