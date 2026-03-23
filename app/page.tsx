import { Hero } from "@/components/Hero";
import { CategoryBar } from "@/components/CategoryBar";
import { DestinationSection } from "@/components/DestinationSection";
import { PromotionSection } from "@/components/PromotionSection";

export default function Home() {
  return (
    <main className="w-full flex-col">
      <Hero />
      <CategoryBar />
      <DestinationSection />
      <PromotionSection />
    </main>
  );
}
