"use client";

import Image from "next/image";
import { Search, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      className="relative w-full px-4 sm:px-6 lg:px-10 pt-4"
      aria-label="Hero — search vacation properties"
    >
      {/* Background Image Container */}
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-[550px] sm:h-[600px] md:h-[700px] max-w-7xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden"
      >
        <Image
          src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury holiday home with a terrace overlooking turquoise waters surrounded by mountains"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1280px"
          className="object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-white text-4xl sm:text-5xl md:text-7xl font-bold max-w-4xl leading-[1.1] drop-shadow-xl"
          >
            Discover Your Perfect
            <br />
            Holiday Home
          </motion.h1>

          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/85 mt-5 text-sm sm:text-base md:text-lg max-w-2xl font-medium drop-shadow-md leading-relaxed"
          >
            Find stunning holiday homes with matching options to satisfy your
            specific tastes — from cozy cabins to expansive villas.
          </motion.p>
        </div>
      </motion.div>

      {/* Floating Search Bar */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative -mt-8 z-10 w-[92%] max-w-3xl mx-auto"
      >
        <form
          role="search"
          aria-label="Search vacation properties"
          className="bg-white rounded-full flex items-center p-2 shadow-xl hover:shadow-2xl transition-shadow duration-300"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex-1 flex items-center gap-3 px-5">
            <MapPin
              className="w-5 h-5 text-muted shrink-0"
              aria-hidden="true"
            />
            <label htmlFor="hero-search" className="sr-only">
              Enter a location to search vacation properties
            </label>
            <input
              id="hero-search"
              type="text"
              placeholder="Enter Location"
              className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted font-semibold text-sm sm:text-base py-2"
              autoComplete="off"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={<Search className="w-4 h-4" aria-hidden="true" />}
            className="text-sm sm:text-base shrink-0"
          >
            <span className="hidden sm:inline">Search</span>
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
