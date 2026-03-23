"use client";

import { motion } from "framer-motion";
import { BedDouble, Home, Map, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CategoryBar() {
  const categories = [
    { icon: BedDouble, title: "Holiday Listings", subtitle: "Rates from" },
    { icon: Home, title: "Featured Villas", subtitle: "Staycation" },
    { icon: Map, title: "Stay Type", subtitle: "Dates are magic" },
    { icon: Info, title: "About & Stats", subtitle: "Simpler to walk around" },
  ];

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-5xl mx-auto w-[92%] bg-secondary rounded-[2rem] p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm mt-6 relative z-10"
      role="navigation"
      aria-label="Property categories"
    >
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 md:gap-8 lg:gap-10 w-full px-2 lg:px-6">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-background/60 transition-colors duration-200 group cursor-pointer"
              aria-label={`${cat.title} — ${cat.subtitle}`}
            >
              <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-200">
                <Icon
                  className="w-5 h-5 text-secondary"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm text-foreground">
                  {cat.title}
                </span>
                <span className="text-xs text-muted font-medium">
                  {cat.subtitle}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <Button
        variant="primary"
        size="md"
        className="shrink-0 mt-2 md:mt-0"
      >
        Review
      </Button>
    </motion.div>
  );
}
