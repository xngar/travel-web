"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PromotionSection() {
  return (
    <section
      className="w-full bg-secondary py-24 md:py-32 relative overflow-hidden"
      aria-labelledby="promo-heading"
    >
      {/* Subtle decorative circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/[0.03] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/[0.04] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center relative">
        {/* Left House Image */}
        <motion.div
          initial={{ opacity: 0, x: -30, rotate: -1 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[350px] md:h-[420px] w-full rounded-[2rem] overflow-hidden shadow-lg border-4 border-white group cursor-pointer"
        >
          <Image
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
            alt="Modern luxury vacation property with green lawn and minimalist architecture"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col space-y-6 max-w-lg"
        >
          <h2
            id="promo-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-[1.1] tracking-tight"
          >
            Score Vacation Properties Home Worldwide
          </h2>
          <p className="text-muted leading-relaxed font-medium text-sm md:text-base">
            Find vacation properties all over the world, seamlessly integrated
            with smart solutions to offer you maximum comfort and security
            wherever you decide to travel next.
          </p>
          <Button
            variant="primary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
            iconPosition="right"
            className="self-start mt-2"
          >
            Our App
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
