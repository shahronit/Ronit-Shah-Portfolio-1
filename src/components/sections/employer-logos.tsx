import Image from "next/image";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

/** Employer marks — see docs/BRAND_ASSETS.md */
const logos = [
  {
    src: "/images/brands/astound.svg",
    alt: "Astound Digital",
    width: 200,
    height: 40,
    className: "h-10 w-auto max-h-12 object-contain sm:h-11",
  },
  {
    src: "/images/brands/tech-mahindra.png",
    alt: "Tech Mahindra",
    width: 180,
    height: 50,
    className: "h-10 w-auto max-h-12 object-contain sm:h-11",
  },
  {
    src: "/images/brands/lodestone.png",
    alt: "Lodestone, a Tech Mahindra company",
    width: 192,
    height: 40,
    className: "h-10 w-auto min-w-[128px] max-h-12 object-contain sm:h-11 sm:min-w-[148px]",
  },
];

export function EmployerLogosSection() {
  return (
    <section className="border-y border-charcoal/10 bg-white/80 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Employers & experience
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {logos.map((logo) => (
              <li key={logo.alt} className="flex items-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className={logo.className}
                />
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}