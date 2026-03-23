import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";

export const metadata = {
  title: "Promotions — Vacation PROPERTY",
  description:
    "Unlock exclusive deals, seasonal promotions, and special offers on vacation properties worldwide.",
};

const promos = [
  {
    title: "Summer Escape",
    discount: "20% OFF",
    desc: "Valid on all coastal properties booked before May. Enjoy sun-drenched beaches and crystal-clear waters at incredible savings.",
    img: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop",
    tag: "Popular",
  },
  {
    title: "Mountain Retreat",
    discount: "Get 1 Night Free",
    desc: "Stay 5 nights or more in select cabins and chalets. Wake up to misty peaks and cozy fireplace evenings.",
    img: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop",
    tag: "Limited",
  },
  {
    title: "Early Bird Winter",
    discount: "15% OFF",
    desc: "Reserve your winter holiday now and secure the best rates. From ski lodges to snowy retreats.",
    img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=2070&auto=format&fit=crop",
    tag: "New",
  },
];

export default function PromotionsPage() {
  return (
    <main className="w-full flex-col pb-24">
      {/* Page Header */}
      <section className="relative w-full mt-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative w-full h-[300px] sm:h-[350px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070&auto=format&fit=crop"
            alt="Tropical pool resort with palm trees"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-accent/30 via-accent/10 to-accent/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
              <span className="text-white/90 text-sm font-semibold tracking-wider uppercase">
                Special Offers
              </span>
            </div>
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight drop-shadow-xl">
              Exclusive Offers
            </h1>
            <p className="text-white/85 mt-4 text-sm md:text-base max-w-lg font-medium drop-shadow-md">
              Unlock special deals and seasonal promotions to make your dream
              holiday more affordable.
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-10 mt-8 text-sm text-muted"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </li>
          <li aria-current="page" className="text-foreground font-semibold">
            Promotions
          </li>
        </ol>
      </nav>

      {/* Promos Grid */}
      <section
        className="max-w-7xl mx-auto px-6 lg:px-10 mt-10 w-full"
        aria-labelledby="promos-heading"
      >
        <h2 id="promos-heading" className="sr-only">
          Available promotions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {promos.map((promo, idx) => (
            <article
              key={idx}
              className="group flex flex-col rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 border border-border bg-white"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={promo.img}
                  alt={promo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Discount Badge */}
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-md">
                  {promo.discount}
                </div>

                {/* Tag Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-foreground font-semibold text-[10px] px-3 py-1 rounded-full tracking-wider uppercase shadow-sm">
                  {promo.tag}
                </div>

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-muted text-sm font-medium leading-relaxed flex-1">
                  {promo.desc}
                </p>
                <button className="mt-6 bg-secondary text-primary font-bold px-6 py-3 rounded-xl w-full hover:bg-primary hover:text-primary-foreground transition-all duration-200 border border-transparent active:scale-[0.98]">
                  Claim Offer
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
